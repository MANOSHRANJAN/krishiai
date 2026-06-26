// recommendations.js — Rule-based "what should I plant?" engine.
// Scores every crop against:
//   - the current month (vs the crop's sowing season)
//   - the user's climate (humid / arid / temperate / etc.)
//   - the live mandi price in the user's region (best price = bonus)
//   - water need (penalize water-hungry crops in arid climates)
// Returns a ranked list with a short "why" string per crop.

import { CROPS, getCrop } from "./crops.js";
import { LOCATION_INDEX } from "./locations.js";
import { bestPrice, PRICE_UNIT } from "./mandi.js";

// Per-crop sowing windows (months are 0-indexed; inclusive). Multiple windows allowed.
const SOWING_WINDOWS = {
  tomato:    [{ months: [5, 7], season: "kharif" }, { months: [10, 0], season: "rabi" }],
  rice:      [{ months: [5, 6], season: "kharif" }],
  wheat:     [{ months: [9, 11], season: "rabi" }],
  potato:    [{ months: [9, 10], season: "rabi" }],
  onion:     [{ months: [9, 10], season: "rabi" }],
  brinjal:   [{ months: [0, 11], season: "any" }],
  chilli:    [{ months: [1, 2], season: "summer" }, { months: [5, 6], season: "kharif" }],
  cotton:    [{ months: [4, 6], season: "kharif" }],
  sugarcane: [{ months: [1, 2], season: "spring" }, { months: [9, 10], season: "autumn" }],
  mustard:   [{ months: [8, 9], season: "rabi" }],
  maize:     [{ months: [5, 6], season: "kharif" }, { months: [1, 1], season: "rabi" }],
  tea:       [{ months: [2, 4], season: "spring" }],
};

// Climate suitability map: crop -> { climate: 0..3 score }.
// 3 = thrives, 0 = poor fit.
const CLIMATE_FIT = {
  "humid-subtropical":  { rice: 3, tea: 3, sugarcane: 3, tomato: 2, brinjal: 3, chilli: 3, maize: 2, mustard: 2, wheat: 2, potato: 2, onion: 2, cotton: 1 },
  "subtropical":        { wheat: 3, mustard: 3, potato: 3, onion: 3, tomato: 3, maize: 3, rice: 2, brinjal: 2, chilli: 2, sugarcane: 2, cotton: 2, tea: 0 },
  "semi-arid":          { cotton: 3, maize: 2, wheat: 2, mustard: 2, onion: 3, chilli: 3, tomato: 2, sugarcane: 1, brinjal: 2, rice: 1, potato: 2, tea: 0 },
  "arid":               { mustard: 3, cotton: 2, wheat: 1, chilli: 2, onion: 2, tomato: 1, maize: 1, brinjal: 1, sugarcane: 0, rice: 0, potato: 0, tea: 0 },
  "tropical-savanna":   { rice: 3, sugarcane: 3, cotton: 3, maize: 3, tomato: 3, brinjal: 3, chilli: 3, onion: 3, mustard: 1, wheat: 1, potato: 2, tea: 1 },
  "temperate":          { tea: 3, potato: 3, wheat: 2, mustard: 2, maize: 1, tomato: 1, brinjal: 1, chilli: 1, onion: 2, rice: 0, sugarcane: 0, cotton: 0 },
};

// Water need (1=low, 2=medium, 3=high)
const WATER_NEED = {
  rice: 3, sugarcane: 3, tea: 3,
  tomato: 2, brinjal: 2, chilli: 2, potato: 2, onion: 2, maize: 2, wheat: 2, cotton: 2,
  mustard: 1,
};

// Approx yield + price profile per acre, used to compute a rough profit number.
// yieldKg = typical yield (kg/acre). costPerAcre = inputs+labour estimate.
const PROFITABILITY = {
  rice:      { yieldKg: 2200, costPerAcre: 18000, durationDays: 130 },
  wheat:     { yieldKg: 1900, costPerAcre: 16000, durationDays: 130 },
  tomato:    { yieldKg: 12000, costPerAcre: 45000, durationDays: 95 },
  potato:    { yieldKg: 9000, costPerAcre: 35000, durationDays: 100 },
  onion:     { yieldKg: 8000, costPerAcre: 32000, durationDays: 130 },
  brinjal:   { yieldKg: 10000, costPerAcre: 30000, durationDays: 150 },
  chilli:    { yieldKg: 3500, costPerAcre: 38000, durationDays: 150 },
  cotton:    { yieldKg: 1100, costPerAcre: 28000, durationDays: 180 },
  sugarcane: { yieldKg: 35000,costPerAcre: 45000, durationDays: 360 },
  mustard:   { yieldKg: 700,  costPerAcre: 11000, durationDays: 130 },
  maize:     { yieldKg: 2400, costPerAcre: 16000, durationDays: 110 },
  tea:       { yieldKg: 1500, costPerAcre: 60000, durationDays: 365 },
};

function monthInWindow(month, win) {
  if (win.months[0] <= win.months[1]) {
    return month >= win.months[0] && month <= win.months[1];
  }
  // Wraps across year-end, e.g. Nov–Jan
  return month >= win.months[0] || month <= win.months[1];
}

// Return ranked recommendations for the user's location and current month.
// excludeIds: crops the user already grows (still listed, but flagged "alreadyGrowing").
export function recommendCrops({ locationId, month, excludeIds = [] }) {
  const loc = LOCATION_INDEX[locationId];
  const climate = (loc && loc.climate) || "subtropical";
  const m = (typeof month === "number") ? month : new Date().getMonth();

  const results = CROPS.map(crop => {
    const wins = SOWING_WINDOWS[crop.id] || [];
    const inSeason = wins.some(w => monthInWindow(m, w));
    const climateScore = (CLIMATE_FIT[climate] && CLIMATE_FIT[climate][crop.id]) ?? 1;
    const profit = computeProfit(crop.id, locationId);

    // Base score 0-100. Heavy weight on in-season + climate.
    let score = 0;
    score += inSeason ? 45 : 5;
    score += climateScore * 12;            // 0..36
    score += Math.min(15, profit.profit > 0 ? Math.round(profit.profit / 4000) : 0); // 0..15
    score -= (WATER_NEED[crop.id] === 3 && (climate === "arid" || climate === "semi-arid")) ? 12 : 0;

    score = Math.max(0, Math.min(100, score));
    return {
      crop,
      score,
      inSeason,
      climateScore,
      water: WATER_NEED[crop.id] || 2,
      profit,
      alreadyGrowing: excludeIds.includes(crop.id),
      reasons: buildReasons({ crop, inSeason, climateScore, water: WATER_NEED[crop.id] || 2, climate, profit }),
    };
  }).sort((a, b) => {
    // Non-growing crops come first, then by score.
    if (a.alreadyGrowing !== b.alreadyGrowing) return a.alreadyGrowing ? 1 : -1;
    return b.score - a.score;
  });

  return results;
}

function computeProfit(cropId, locationId) {
  const p = PROFITABILITY[cropId];
  if (!p) return { profit: 0, revenue: 0, yieldKg: 0, durationDays: 0, pricePerKg: 0 };
  const best = bestPrice(cropId, locationId);
  const pricePerKg = best ? best.price : 20;
  const revenue = p.yieldKg * pricePerKg;
  const profit = revenue - p.costPerAcre;
  return { revenue, profit, yieldKg: p.yieldKg, durationDays: p.durationDays, pricePerKg };
}

// Reason strings per language — short, plain language.
function buildReasons({ crop, inSeason, climateScore, water, climate, profit }) {
  return {
    en: [
      inSeason ? "Right sowing season now" : "Wait for the next sowing window",
      climateScore >= 3 ? `Thrives in ${climate} climate` :
      climateScore >= 2 ? "Good climate match" :
      climateScore >= 1 ? "Workable in your climate" :
                          `Hard to grow in ${climate}`,
      water === 3 ? "Needs lots of water" : water === 2 ? "Moderate water need" : "Low water need",
      profit.profit > 30000 ? "Strong profit potential" :
      profit.profit > 0     ? "Modest profit per acre" :
                              "Tight margins right now",
    ],
    hi: [
      inSeason ? "बुवाई का सही समय है" : "अगली बुवाई का इंतज़ार करें",
      climateScore >= 3 ? "आपके मौसम के लिए बहुत अच्छा" :
      climateScore >= 2 ? "मौसम सही बैठता है" :
      climateScore >= 1 ? "आपके मौसम में चल जाएगा" :
                          "आपके मौसम के लिए मुश्किल",
      water === 3 ? "पानी की बहुत जरूरत" : water === 2 ? "मध्यम पानी" : "कम पानी चाहिए",
      profit.profit > 30000 ? "अच्छा लाभ हो सकता है" :
      profit.profit > 0     ? "मध्यम लाभ" :
                              "अभी मुनाफा कम",
    ],
    as: [
      inSeason ? "ৰোপণৰ সঠিক সময়" : "অহা ৰোপণৰ সময়লৈ অপেক্ষা কৰক",
      climateScore >= 3 ? "আপোনাৰ বতৰৰ বাবে অতি উত্তম" :
      climateScore >= 2 ? "বতৰ মিলে" :
      climateScore >= 1 ? "চলিব পাৰে" :
                          "বতৰৰ বাবে কঠিন",
      water === 3 ? "অধিক পানী লাগে" : water === 2 ? "মধ্যম পানী" : "কম পানী লাগে",
      profit.profit > 30000 ? "ভাল লাভৰ সম্ভাৱনা" :
      profit.profit > 0     ? "মধ্যম লাভ" :
                              "এতিয়া লাভ কম",
    ],
  };
}

export { WATER_NEED, PROFITABILITY };
