// mandi.js — synthetic mandi (market) prices for Indian crops.
// Generates a stable price across nearby mandis with a 7-day history per crop.

import { LOCATIONS, LOCATION_INDEX, distanceKm } from "./locations.js";

// Crop -> base price per kg (INR), realistic mid-2025 ranges.
const CROP_PRICE = {
  tomato:    { base: 22, swing: 14, unit: "kg" },
  rice:      { base: 24, swing: 4,  unit: "kg" },
  wheat:     { base: 26, swing: 3,  unit: "kg" },
  potato:    { base: 18, swing: 8,  unit: "kg" },
  onion:     { base: 28, swing: 12, unit: "kg" },
  brinjal:   { base: 20, swing: 8,  unit: "kg" },
  chilli:    { base: 60, swing: 30, unit: "kg" },
  cotton:    { base: 70, swing: 10, unit: "kg" },
  sugarcane: { base: 4,  swing: 1,  unit: "kg" },
  mustard:   { base: 55, swing: 12, unit: "kg" },
  maize:     { base: 22, swing: 4,  unit: "kg" },
  tea:       { base: 180, swing: 40, unit: "kg" },
};

function seedRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}
function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
  return h;
}

// Price for a given crop in a given mandi (locationId). Stable per (crop, location).
export function priceFor(cropId, locationId) {
  const cfg = CROP_PRICE[cropId];
  if (!cfg) return null;
  const rand = seedRand(hash(cropId + ":" + locationId));
  const offset = (rand() - 0.5) * cfg.swing * 1.2;
  const price = Math.round((cfg.base + offset) * 10) / 10;
  return Math.max(2, price);
}

// 7-day history (oldest first) for a (crop, location). Price[6] is "today".
export function priceHistory(cropId, locationId) {
  const cfg = CROP_PRICE[cropId];
  if (!cfg) return [];
  const today = priceFor(cropId, locationId);
  const rand = seedRand(hash("hist:" + cropId + ":" + locationId));
  const days = [];
  let p = today;
  for (let i = 0; i < 7; i++) {
    days.push(Math.round(p * 10) / 10);
    p = p + (rand() - 0.45) * cfg.swing * 0.15;
    p = Math.max(2, p);
  }
  return days.reverse(); // oldest -> today
}

// Trend over last 7 days: 'up' / 'down' / 'flat' + percentage.
export function priceTrend(cropId, locationId) {
  const h = priceHistory(cropId, locationId);
  if (h.length < 2) return { dir: "flat", pct: 0 };
  const start = h[0], end = h[h.length - 1];
  const pct = ((end - start) / start) * 100;
  const dir = pct > 2 ? "up" : pct < -2 ? "down" : "flat";
  return { dir, pct: Math.round(pct * 10) / 10 };
}

// All mandis with prices for a crop, sorted by distance from the user's location.
export function mandiList(cropId, userLocationId) {
  const user = LOCATION_INDEX[userLocationId];
  return LOCATIONS.map(loc => {
    const price = priceFor(cropId, loc.id);
    const trend = priceTrend(cropId, loc.id);
    const dist = user ? distanceKm(user, loc) : 0;
    return { location: loc, price, trend, distanceKm: Math.round(dist) };
  })
  .filter(m => m.price != null)
  .sort((a, b) => a.distanceKm - b.distanceKm);
}

// Best-priced mandi for a crop, considering only mandis within a radius (km).
export function bestPrice(cropId, userLocationId, radiusKm = 250) {
  const list = mandiList(cropId, userLocationId);
  const near = list.filter(m => m.distanceKm <= radiusKm);
  if (!near.length) return list[0] || null;
  return near.slice().sort((a, b) => b.price - a.price)[0];
}

// Insight comparing best vs worst nearby price.
export function priceInsight(cropId, userLocationId, radiusKm = 250) {
  const list = mandiList(cropId, userLocationId).filter(m => m.distanceKm <= radiusKm);
  if (list.length < 2) return null;
  const top = list.slice().sort((a, b) => b.price - a.price)[0];
  const bottom = list.slice().sort((a, b) => a.price - b.price)[0];
  if (top.price <= bottom.price) return null;
  const pct = Math.round(((top.price - bottom.price) / bottom.price) * 100);
  if (pct < 5) return null;
  return { top: top.location, bottom: bottom.location, pct };
}

export const PRICE_UNIT = (cropId) => (CROP_PRICE[cropId] && CROP_PRICE[cropId].unit) || "kg";
