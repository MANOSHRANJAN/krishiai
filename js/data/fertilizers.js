// fertilizers.js — common fertilizers in Indian markets
// Each: id, name (en/hi/as), npk: {n, p, k}, type (chemical/organic), bagSizeKg, aliases (for "scan label" simulation)

export const FERTILIZERS = [
  {
    id: "urea",
    name: { en: "Urea", hi: "यूरिया", as: "ইউৰিয়া" },
    npk: { n: 46, p: 0, k: 0 },
    type: "chemical",
    bagSizeKg: 45,
    aliases: ["urea", "iffco urea", "kribhco urea", "neem-coated urea"],
    bestFor: ["rice", "wheat", "maize", "sugarcane"],
    bestStage: ["tillering", "vegetative", "grand-growth"],
    note: { en: "Pure nitrogen — pushes leaf growth.", hi: "केवल नाइट्रोजन — पत्तियाँ बढ़ाती है।", as: "শুদ্ধ নাইট্ৰজেন — পাত বঢ়ায়।" },
  },
  {
    id: "dap",
    name: { en: "DAP", hi: "डीएपी", as: "ডিএপি" },
    npk: { n: 18, p: 46, k: 0 },
    type: "chemical",
    bagSizeKg: 50,
    aliases: ["dap", "diammonium phosphate", "iffco dap"],
    bestFor: ["wheat", "tomato", "potato", "mustard"],
    bestStage: ["sowing", "seedling", "tuber-initiation"],
    note: { en: "Boosts roots and flowering. Use as basal dose.", hi: "जड़ें और फूल मजबूत — बेसल डोज में डालें।", as: "শিপা আৰু ফুলৰ বাবে ভাল — মূল সাৰ হিচাপে দিয়ক।" },
  },
  {
    id: "mop",
    name: { en: "MOP (Muriate of Potash)", hi: "एमओपी (पोटाश)", as: "এম'অ'পি (পটাশ)" },
    npk: { n: 0, p: 0, k: 60 },
    type: "chemical",
    bagSizeKg: 50,
    aliases: ["mop", "muriate of potash", "potash"],
    bestFor: ["potato", "sugarcane", "tomato", "cotton"],
    bestStage: ["fruiting", "tuber-bulking", "boll-formation"],
    note: { en: "Strong potash — improves fruit quality and disease resistance.", hi: "तेज पोटाश — फल और रोग प्रतिरोध बेहतर।", as: "শক্তিশালী পটাশ — ফল আৰু ৰোগ প্ৰতিৰোধ বঢ়ায়।" },
  },
  {
    id: "npk-10-26-26",
    name: { en: "NPK 10:26:26", hi: "एनपीके 10:26:26", as: "এনপিকে ১০:২৬:২৬" },
    npk: { n: 10, p: 26, k: 26 },
    type: "chemical",
    bagSizeKg: 50,
    aliases: ["10:26:26", "npk 10:26:26", "complex 10 26 26"],
    bestFor: ["cotton", "potato", "sugarcane"],
    bestStage: ["flowering", "fruiting", "boll-formation"],
    note: { en: "Balanced for flowering and fruiting.", hi: "फूल और फल के लिए संतुलित।", as: "ফুল আৰু ফলৰ বাবে সন্তুলিত।" },
  },
  {
    id: "npk-12-32-16",
    name: { en: "NPK 12:32:16", hi: "एनपीके 12:32:16", as: "এনপিকে ১২:৩২:১৬" },
    npk: { n: 12, p: 32, k: 16 },
    type: "chemical",
    bagSizeKg: 50,
    aliases: ["12:32:16", "npk 12:32:16"],
    bestFor: ["wheat", "rice", "mustard"],
    bestStage: ["sowing", "seedling"],
    note: { en: "Good basal dose for cereals.", hi: "अनाज की बेसल डोज के लिए अच्छा।", as: "শস্যৰ মূল সাৰ হিচাপে ভাল।" },
  },
  {
    id: "ssp",
    name: { en: "SSP (Single Super Phosphate)", hi: "एसएसपी", as: "এছএছপি" },
    npk: { n: 0, p: 16, k: 0 },
    type: "chemical",
    bagSizeKg: 50,
    aliases: ["ssp", "single super phosphate"],
    bestFor: ["mustard", "wheat", "potato"],
    bestStage: ["sowing", "seedling"],
    note: { en: "Adds phosphorus + sulphur — good for oilseeds.", hi: "फॉस्फोरस + सल्फर — तिलहन के लिए बढ़िया।", as: "ফছফৰাছ + চালফাৰ — তেল-বীজৰ বাবে ভাল।" },
  },
  {
    id: "vermicompost",
    name: { en: "Vermicompost", hi: "केंचुआ खाद", as: "ভাৰ্মিকম্পোষ্ট" },
    npk: { n: 2, p: 1, k: 1 },
    type: "organic",
    bagSizeKg: 30,
    aliases: ["vermicompost", "kechua khaad", "earthworm compost"],
    bestFor: ["tomato", "brinjal", "chilli", "onion"],
    bestStage: ["sowing", "vegetative"],
    note: { en: "Slow-release, improves soil life. Add 2 tonnes/acre.", hi: "धीमी गति, मिट्टी जीवंत। 2 टन/एकड़।", as: "লাহে লাহে কাম কৰে, মাটি জীৱিত ৰাখে। ২ টন/একৰ।"},
  },
  {
    id: "fym",
    name: { en: "Farm Yard Manure", hi: "गोबर खाद", as: "গোবৰ সাৰ" },
    npk: { n: 0.5, p: 0.2, k: 0.5 },
    type: "organic",
    bagSizeKg: 50,
    aliases: ["fym", "farmyard manure", "gobar khaad"],
    bestFor: ["rice", "wheat", "tomato", "potato"],
    bestStage: ["land-preparation"],
    note: { en: "Add 5–8 tonnes/acre 3 weeks before sowing.", hi: "बुवाई से 3 हफ्ते पहले 5–8 टन/एकड़।", as: "ৰোপণৰ ৩ সপ্তাহ আগতে ৫-৮ টন/একৰ।"},
  },
];

export const FERT_INDEX = Object.fromEntries(FERTILIZERS.map(f => [f.id, f]));

// Crop nutrient demand at each stage. Values are 0-3 (none, low, medium, high).
// Used to score whether a fertilizer is right for the crop right now.
export const CROP_DEMAND = {
  rice: {
    nursery: { n: 1, p: 2, k: 1 },
    tillering: { n: 3, p: 0, k: 1 },
    "panicle-initiation": { n: 2, p: 1, k: 2 },
    "grain-filling": { n: 1, p: 0, k: 2 },
  },
  wheat: {
    seedling: { n: 1, p: 3, k: 1 },
    tillering: { n: 3, p: 0, k: 1 },
    heading: { n: 2, p: 1, k: 2 },
    ripening: { n: 0, p: 0, k: 2 },
  },
  tomato: {
    seedling: { n: 1, p: 3, k: 1 },
    vegetative: { n: 3, p: 1, k: 2 },
    flowering: { n: 1, p: 2, k: 3 },
    fruiting: { n: 1, p: 1, k: 3 },
  },
  potato: {
    sprouting: { n: 2, p: 3, k: 2 },
    vegetative: { n: 2, p: 1, k: 2 },
    "tuber-initiation": { n: 1, p: 2, k: 3 },
    "tuber-bulking": { n: 1, p: 1, k: 3 },
  },
  onion: {
    seedling: { n: 1, p: 2, k: 1 },
    vegetative: { n: 2, p: 1, k: 2 },
    "bulb-formation": { n: 1, p: 1, k: 3 },
    maturity: { n: 0, p: 0, k: 2 },
  },
  brinjal: {
    seedling: { n: 1, p: 2, k: 1 },
    vegetative: { n: 3, p: 1, k: 2 },
    flowering: { n: 1, p: 2, k: 2 },
    fruiting: { n: 1, p: 1, k: 3 },
  },
  chilli: {
    seedling: { n: 1, p: 2, k: 1 },
    vegetative: { n: 2, p: 1, k: 2 },
    flowering: { n: 1, p: 2, k: 2 },
    fruiting: { n: 1, p: 1, k: 3 },
  },
  cotton: {
    seedling: { n: 1, p: 2, k: 1 },
    vegetative: { n: 3, p: 1, k: 2 },
    flowering: { n: 2, p: 2, k: 2 },
    "boll-formation": { n: 1, p: 1, k: 3 },
  },
  sugarcane: {
    germination: { n: 1, p: 2, k: 1 },
    tillering: { n: 3, p: 0, k: 2 },
    "grand-growth": { n: 3, p: 0, k: 2 },
    ripening: { n: 0, p: 0, k: 2 },
  },
  mustard: {
    seedling: { n: 1, p: 3, k: 1 },
    vegetative: { n: 2, p: 1, k: 1 },
    flowering: { n: 1, p: 1, k: 2 },
    "pod-formation": { n: 0, p: 0, k: 2 },
  },
  maize: {
    seedling: { n: 1, p: 3, k: 1 },
    vegetative: { n: 3, p: 1, k: 2 },
    tasseling: { n: 2, p: 1, k: 2 },
    "grain-filling": { n: 1, p: 0, k: 2 },
  },
  tea: {
    pruning: { n: 1, p: 1, k: 1 },
    flushing: { n: 3, p: 1, k: 2 },
    plucking: { n: 2, p: 1, k: 2 },
  },
};

// Score a fertilizer choice against a crop+stage. Returns { score 0-100, verdict 'good'/'meh'/'bad' }.
export function scoreFertilizer(fertId, cropId, stage) {
  const f = FERT_INDEX[fertId];
  const demand = CROP_DEMAND[cropId] && CROP_DEMAND[cropId][stage];
  if (!f || !demand) return { score: 50, verdict: "meh" };

  // Normalize fertilizer NPK to 0-3 scale
  const supply = {
    n: f.npk.n >= 30 ? 3 : f.npk.n >= 15 ? 2 : f.npk.n >= 5 ? 1 : 0,
    p: f.npk.p >= 30 ? 3 : f.npk.p >= 15 ? 2 : f.npk.p >= 5 ? 1 : 0,
    k: f.npk.k >= 30 ? 3 : f.npk.k >= 15 ? 2 : f.npk.k >= 5 ? 1 : 0,
  };

  // Penalize over-supply where demand is low; reward where demand is high.
  let score = 50;
  for (const k of ["n", "p", "k"]) {
    const diff = supply[k] - demand[k];
    if (demand[k] >= 2 && supply[k] >= 2) score += 18;
    else if (demand[k] === 0 && supply[k] >= 2) score -= 18;
    else if (Math.abs(diff) <= 1) score += 6;
    else score -= 6;
  }
  score = Math.max(0, Math.min(100, score));
  const verdict = score >= 70 ? "good" : score >= 45 ? "meh" : "bad";
  return { score, verdict };
}

// Match a scanned/typed label to a fertilizer id (very lenient).
export function matchFertilizer(label) {
  if (!label) return null;
  const q = label.toLowerCase().trim();
  for (const f of FERTILIZERS) {
    if (f.aliases.some(a => q.includes(a.toLowerCase()))) return f;
  }
  // Check NPK pattern like "10:26:26" or "10-26-26"
  const m = q.match(/(\d{1,2})[:\-\s](\d{1,2})[:\-\s](\d{1,2})/);
  if (m) {
    const n = +m[1], p = +m[2], k = +m[3];
    let best = null, bestDist = 999;
    for (const f of FERTILIZERS) {
      const d = Math.abs(f.npk.n - n) + Math.abs(f.npk.p - p) + Math.abs(f.npk.k - k);
      if (d < bestDist) { bestDist = d; best = f; }
    }
    if (bestDist < 10) return best;
  }
  return null;
}

// Recommended dose per acre (kg) — rough demo numbers.
export function recommendedDose(fertId, cropId) {
  const table = {
    urea: { rice: 50, wheat: 55, maize: 50, sugarcane: 80, default: 40 },
    dap: { wheat: 50, tomato: 30, potato: 50, mustard: 30, default: 30 },
    mop: { potato: 50, sugarcane: 40, tomato: 25, cotton: 30, default: 25 },
    "npk-10-26-26": { cotton: 50, potato: 60, default: 40 },
    "npk-12-32-16": { wheat: 50, rice: 50, default: 40 },
    ssp: { mustard: 100, wheat: 80, potato: 80, default: 60 },
    vermicompost: { default: 200 },
    fym: { default: 2000 },
  };
  const t = table[fertId];
  if (!t) return 30;
  return t[cropId] || t.default;
}
