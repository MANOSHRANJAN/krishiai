// weather.js — deterministic synthetic weather for demo/offline use.
// Generates a plausible 7-day forecast based on location climate and current month.
// No network calls — fully offline.

import { LOCATIONS, LOCATION_INDEX } from "./locations.js";

const CLIMATE_BASE = {
  "humid-subtropical":  { tempBase: 28, tempSwing: 6, humidity: 78, rainProb: 0.45 },
  "subtropical":        { tempBase: 26, tempSwing: 8, humidity: 60, rainProb: 0.25 },
  "semi-arid":          { tempBase: 30, tempSwing: 9, humidity: 45, rainProb: 0.15 },
  "arid":               { tempBase: 33, tempSwing: 11,humidity: 30, rainProb: 0.08 },
  "tropical-savanna":   { tempBase: 28, tempSwing: 5, humidity: 65, rainProb: 0.30 },
  "temperate":          { tempBase: 18, tempSwing: 7, humidity: 70, rainProb: 0.40 },
};

// Indian monsoon adjustments (month: 0..11)
const MONSOON_BIAS = {
  0: { temp: -6, rain: -0.20 }, 1: { temp: -4, rain: -0.20 }, 2: { temp: -1, rain: -0.10 },
  3: { temp: 4,  rain: -0.10 }, 4: { temp: 6,  rain: 0.00 },  5: { temp: 4,  rain: 0.20 },
  6: { temp: 1,  rain: 0.40 },  7: { temp: 0,  rain: 0.45 },  8: { temp: 1,  rain: 0.30 },
  9: { temp: 0,  rain: 0.05 },  10:{ temp: -3, rain: -0.15 }, 11:{ temp: -5, rain: -0.20 },
};

const ICONS = ["sun", "partly", "cloud", "rain", "storm", "fog"];

function seedRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function pickIcon(rainProb, temp) {
  if (rainProb > 0.7) return "storm";
  if (rainProb > 0.4) return "rain";
  if (rainProb > 0.25) return "partly";
  if (temp > 38) return "sun";
  if (temp < 8) return "fog";
  return "sun";
}

function condition(icon) {
  return {
    sun:    { en: "Clear and sunny",    hi: "साफ धूप",          as: "ৰ’দৰ পৰিষ্কাৰ" },
    partly: { en: "Partly cloudy",      hi: "थोड़ा बादल",        as: "অলপ ডাৱৰীয়া" },
    cloud:  { en: "Cloudy",             hi: "बादल छाए",          as: "ডাৱৰীয়া" },
    rain:   { en: "Rain expected",      hi: "बारिश संभव",        as: "বৰষুণৰ সম্ভাৱনা" },
    storm:  { en: "Thunderstorm",       hi: "तूफान",            as: "ধুমুহা" },
    fog:    { en: "Foggy / cool",       hi: "कोहरा",            as: "কুঁৱলী" },
  }[icon] || { en: "Mixed", hi: "मिला-जुला", as: "মিশ্ৰিত" };
}

// Deterministic 7-day forecast for a (locationId, year+monthOfYear) combo.
// Produces stable values so demo doesn't flicker.
export function getForecast(locationId, dayKey) {
  const loc = LOCATION_INDEX[locationId] || LOCATIONS[0];
  const base = CLIMATE_BASE[loc.climate] || CLIMATE_BASE["subtropical"];
  // Use a fixed reference date so demo results are reproducible.
  const month = (dayKey != null ? dayKey % 12 : 5);
  const bias = MONSOON_BIAS[month] || { temp: 0, rain: 0 };
  const seed = hash(locationId + ":" + month);
  const rand = seedRand(seed);

  const days = [];
  for (let i = 0; i < 7; i++) {
    const dayRand = rand();
    const swing = (rand() - 0.5) * base.tempSwing;
    const temp = Math.round(base.tempBase + bias.temp + swing);
    const hi = temp + Math.round(rand() * 4 + 2);
    const lo = temp - Math.round(rand() * 5 + 3);
    const humidity = Math.max(20, Math.min(95, Math.round(base.humidity + (rand() - 0.5) * 20)));
    const wind = Math.round(rand() * 20 + 5);
    const rainProb = Math.max(0, Math.min(1, base.rainProb + bias.rain + (rand() - 0.5) * 0.2));
    const rainPct = Math.round(rainProb * 100);
    const icon = pickIcon(rainProb, temp);
    const dayIndex = (i + Math.floor(seed % 7)) % 7;
    days.push({
      i, dayIndex, hi, lo, temp, humidity, wind, rainPct, icon,
      cond: condition(icon),
      feelsLike: Math.round(temp + (humidity > 70 ? 2 : 0) + (wind > 20 ? -2 : 0)),
    });
  }
  return days;
}

// Active alerts based on the forecast.
export function getAlerts(forecast) {
  const alerts = [];
  const heavyRainDay = forecast.find((d, i) => i <= 2 && d.rainPct >= 70);
  const stormDay = forecast.find((d, i) => i <= 3 && d.icon === "storm");
  const heatDay = forecast.find((d, i) => i <= 4 && d.hi >= 40);
  const coldDay = forecast.find((d, i) => i <= 4 && d.lo <= 5);

  if (stormDay) {
    alerts.push({
      kind: "storm",
      title: { en: "Thunderstorm warning", hi: "तूफान चेतावनी", as: "ধুমুহাৰ সতৰ্কতা" },
      message: {
        en: `Thunderstorm expected in ${stormDay.i === 0 ? "next 24 hours" : "the coming days"}. Tie up tall plants, secure stored grain.`,
        hi: `${stormDay.i === 0 ? "अगले 24 घंटे में" : "आने वाले दिनों में"} तूफान। ऊँचे पौधे बाँधें, अनाज सुरक्षित करें।`,
        as: `${stormDay.i === 0 ? "অহা ২৪ ঘন্টাত" : "অহা দিনত"} ধুমুহা। ওখ গছ বান্ধক, শস্য সুৰক্ষিত কৰক।`,
      },
    });
  } else if (heavyRainDay) {
    alerts.push({
      kind: "rain",
      title: { en: "Heavy rain ahead", hi: "तेज बारिश आ रही है", as: "ধাৰাষাৰ বৰষুণ আহি আছে" },
      message: {
        en: `Heavy rain in ${heavyRainDay.i === 0 ? "the next 24 hours" : "coming days"}. Hold off on spraying, drain low-lying fields.`,
        hi: `${heavyRainDay.i === 0 ? "अगले 24 घंटे" : "आने वाले दिन"} तेज बारिश। छिड़काव टालें, निचले खेतों से पानी निकालें।`,
        as: `${heavyRainDay.i === 0 ? "অহা ২৪ ঘন্টা" : "অহা দিনত"} ধাৰাষাৰ বৰষুণ। ছিটিওৱা আজি নকৰিব, পথাৰৰ পানী উলিয়াওক।`,
      },
    });
  }
  if (heatDay) {
    alerts.push({
      kind: "heatwave",
      title: { en: "Heatwave alert", hi: "लू की चेतावनी", as: "ৰ’দৰ ভাপ" },
      message: {
        en: `Temperature crossing 40°C this week. Irrigate early morning or evening only.`,
        hi: `इस हफ्ते 40°C के पार। सिंचाई सुबह जल्दी या शाम को ही करें।`,
        as: `এই সপ্তাহত ৪০°C পাৰ। ৰাতিপুৱা বা সন্ধ্যাত পানী দিয়ক।`,
      },
    });
  }
  if (coldDay) {
    alerts.push({
      kind: "frost",
      title: { en: "Cold/frost risk", hi: "ठंड/पाला", as: "শীত/তুষাৰ" },
      message: {
        en: `Very cold nights this week. Cover seedlings, light a smoke fire near sensitive crops.`,
        hi: `रातें बहुत ठंडी। पौधे ढकें, संवेदनशील फसल के पास धुआँ करें।`,
        as: `ৰাতি বহুত ঠাণ্ডা। পুলি ঢাকক, সংবেদনশীল গছৰ ওচৰত ধোঁৱা কৰক।`,
      },
    });
  }
  return alerts;
}

// Farming tip from the forecast — one line.
export function getFarmingTip(forecast, cropId) {
  const today = forecast[0];
  const next3 = forecast.slice(0, 3);
  const wetSoon = next3.some(d => d.rainPct >= 60);
  const drySpell = next3.every(d => d.rainPct < 25);

  if (wetSoon) {
    return {
      en: "Rain is coming. Skip spraying, postpone fertilizer, drain extra water.",
      hi: "बारिश आ रही है। छिड़काव और खाद टालें, फालतू पानी निकालें।",
      as: "বৰষুণ আহিছে। ছিটিওৱা আৰু সাৰ পিছত, অতিৰিক্ত পানী উলিয়াওক।",
    };
  }
  if (drySpell && today.hi >= 35) {
    return {
      en: "Hot and dry days ahead. Mulch the field and water at sunrise or sunset.",
      hi: "गरम और सूखे दिन। मिट्टी पर पलवार करें, सुबह या शाम पानी दें।",
      as: "গৰম শুকান দিন। মাটিত মালচ দিয়ক, ৰাতিপুৱা বা সন্ধ্যাত পানী দিয়ক।",
    };
  }
  if (today.icon === "fog") {
    return {
      en: "Foggy mornings can spread fungal disease. Inspect leaves daily.",
      hi: "कोहरे में फफूँद फैलती है। रोज़ पत्तियाँ देखें।",
      as: "কুঁৱলীত ফাং বঢ়ে। প্ৰতিদিন পাত পৰীক্ষা কৰক।",
    };
  }
  return {
    en: "Steady weather. Good time for routine field work and weeding.",
    hi: "मौसम स्थिर है। रोज़ का काम और निराई के लिए अच्छा समय।",
    as: "বতৰ স্থিৰ। দৈনন্দিন কাম আৰু আগাছা পেলোৱাৰ ভাল সময়।",
  };
}

function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = (h * 0x01000193) >>> 0;
  }
  return h;
}
