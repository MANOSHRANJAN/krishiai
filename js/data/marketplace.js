// marketplace.js — Marketplace data: buy side (seeds, fertilizers, tools), sell side (other farmers' listings).
// Demo data. User listings are kept in localStorage (storage.js).

import { LOCATIONS, LOCATION_INDEX, distanceKm } from "./locations.js";

// Categories shown in the Buy tab.
export const CATEGORIES = [
  { id: "seeds",        labelKey: "seeds",        icon: "seedling" },
  { id: "fertilizers",  labelKey: "fertilizers",  icon: "fertilizer" },
  { id: "tools",        labelKey: "tools",        icon: "search" },
];

// Buy-side listings (sellers around India). Realistic-ish prices + units.
export const LISTINGS_BUY = [
  // Seeds
  { id: "seed-tomato-arka",   category: "seeds", name: { en: "Tomato seeds — Arka Vikas (10g)", hi: "टमाटर बीज — अर्का विकास (10g)",  as: "বিলাহী বীজ — অৰ্কা বিকাশ (১০g)" },     price: 220, unit: "pack", seller: { name: "Krishi Agro Centre",  loc: "jorhat",   verified: true,  phone: "98640XXXXX" }, stock: "high" },
  { id: "seed-rice-sambha",   category: "seeds", name: { en: "Rice seeds — Sambha Mahsuri (5kg)", hi: "धान बीज — सांभा महसूरी (5kg)",  as: "ধানৰ বীজ — সাম্বা মাহচুৰী (৫কেজি)" },  price: 540, unit: "bag",  seller: { name: "Patil Seeds Pvt Ltd", loc: "nashik",   verified: true,  phone: "97670XXXXX" }, stock: "med"  },
  { id: "seed-wheat-hd3086",  category: "seeds", name: { en: "Wheat — HD-3086 certified (10kg)", hi: "गेहूँ — HD-3086 प्रमाणित (10kg)", as: "ঘেঁহু — HD-৩০৮৬ প্ৰমাণিত (১০কেজি)" }, price: 850, unit: "bag",  seller: { name: "Punjab Bij Bhandar",  loc: "ludhiana", verified: true,  phone: "98140XXXXX" }, stock: "high" },
  { id: "seed-mustard-pusa",  category: "seeds", name: { en: "Mustard — Pusa Bold (1kg)", hi: "सरसों — पूसा बोल्ड (1kg)",          as: "সৰিয়হ — পুছা ব’ল্ড (১কেজি)" },         price: 180, unit: "pack", seller: { name: "IARI Seed Hub",        loc: "varanasi", verified: true,  phone: "94150XXXXX" }, stock: "low"  },
  { id: "seed-onion-nashik",  category: "seeds", name: { en: "Onion — Nashik red (250g)", hi: "प्याज — नाशिक लाल (250g)",            as: "পিঁয়াজ — নাছিক ৰঙা (২৫০g)" },           price: 320, unit: "pack", seller: { name: "Nashik Seeds",         loc: "nashik",   verified: true,  phone: "98810XXXXX" }, stock: "high" },

  // Fertilizers
  { id: "fert-urea-iffco",    category: "fertilizers", name: { en: "Urea 46% N — IFFCO (45kg)",     hi: "यूरिया 46% N — IFFCO (45kg)",   as: "ইউৰিয়া ৪৬% N — IFFCO (৪৫কেজি)" }, price: 270,  unit: "bag", seller: { name: "Co-op Society",      loc: "patna",    verified: true,  phone: "94310XXXXX" }, stock: "high" },
  { id: "fert-dap-iffco",     category: "fertilizers", name: { en: "DAP 18-46-0 — IFFCO (50kg)",    hi: "DAP 18-46-0 — IFFCO (50kg)",     as: "DAP ১৮-৪৬-০ — IFFCO (৫০কেজি)" },  price: 1350, unit: "bag", seller: { name: "Co-op Society",      loc: "lucknow",  verified: true,  phone: "98390XXXXX" }, stock: "med"  },
  { id: "fert-vermi-50kg",    category: "fertilizers", name: { en: "Vermicompost (30kg)",            hi: "केंचुआ खाद (30kg)",              as: "ভাৰ্মিকম্পোষ্ট (৩০কেজি)" },         price: 380,  unit: "bag", seller: { name: "Green Earth Compost",loc: "guwahati", verified: false, phone: "70020XXXXX" }, stock: "high" },
  { id: "fert-neem-oil",      category: "fertilizers", name: { en: "Neem oil pesticide (1L)",        hi: "नीम तेल कीटनाशक (1L)",           as: "নিম তেল কীটনাশক (১L)" },             price: 420,  unit: "btl", seller: { name: "OrganicMandi.in",    loc: "indore",   verified: true,  phone: "98270XXXXX" }, stock: "high" },

  // Tools
  { id: "tool-sprayer-16l",   category: "tools", name: { en: "Knapsack sprayer (16L)",         hi: "नैपसैक स्प्रेयर (16L)",            as: "নেপছেক স্প্ৰেয়াৰ (১৬L)" },        price: 1490, unit: "pc",  seller: { name: "Agritech Tools",     loc: "coimbatore", verified: true,  phone: "94430XXXXX" }, stock: "high" },
  { id: "tool-sickle",        category: "tools", name: { en: "Steel sickle (pack of 4)",       hi: "स्टील हँसिया (4 का सेट)",          as: "ইস্পাত কাচী (৪টা)" },              price: 320,  unit: "pack", seller: { name: "Lohar Brothers",     loc: "bhopal",     verified: false, phone: "97550XXXXX" }, stock: "med"  },
  { id: "tool-power-tiller",  category: "tools", name: { en: "Mini power tiller (8 HP)",       hi: "मिनी पावर टिलर (8 HP)",            as: "মিনি পাৱাৰ টিলাৰ (৮ HP)" },         price: 86000,unit: "pc",  seller: { name: "VST Tillers Dealer", loc: "mysuru",     verified: true,  phone: "94480XXXXX" }, stock: "low"  },
  { id: "tool-drip-kit",      category: "tools", name: { en: "Drip irrigation kit — 1 acre",    hi: "ड्रिप किट — 1 एकड़",                as: "ড্ৰিপ কিট — ১ একৰ" },               price: 18500,unit: "kit", seller: { name: "Jain Irrigation",    loc: "jaipur",     verified: true,  phone: "98290XXXXX" }, stock: "med"  },
];

// Demo sell-side listings — other farmers selling produce.
export const LISTINGS_SELL = [
  { id: "sell-tomato-1", crop: "tomato",  qtyKg: 800, price: 22, seller: { name: "Ramesh Devi",  loc: "patna",     phone: "94310XXXXX" }, postedAt: Date.now() - 1000*60*60*5 },
  { id: "sell-rice-1",   crop: "rice",    qtyKg: 1500,price: 25, seller: { name: "Pranab Das",   loc: "guwahati",  phone: "70020XXXXX" }, postedAt: Date.now() - 1000*60*60*22 },
  { id: "sell-potato-1", crop: "potato",  qtyKg: 1200,price: 17, seller: { name: "Surinder Singh",loc:"ludhiana",  phone: "98140XXXXX" }, postedAt: Date.now() - 1000*60*60*30 },
  { id: "sell-onion-1",  crop: "onion",   qtyKg: 600, price: 28, seller: { name: "Vinod Patil",  loc: "nashik",    phone: "98810XXXXX" }, postedAt: Date.now() - 1000*60*60*48 },
  { id: "sell-wheat-1",  crop: "wheat",   qtyKg: 2200,price: 25, seller: { name: "Kamla Verma",  loc: "lucknow",   phone: "98390XXXXX" }, postedAt: Date.now() - 1000*60*60*70 },
  { id: "sell-chilli-1", crop: "chilli",  qtyKg: 200, price: 65, seller: { name: "M. Reddy",     loc: "warangal",  phone: "94400XXXXX" }, postedAt: Date.now() - 1000*60*60*90 },
];

// Annotate a listing with the distance from the user.
export function withDistance(item, userLocationId) {
  const user = LOCATION_INDEX[userLocationId];
  const sellerLoc = LOCATION_INDEX[item.seller.loc];
  const dist = (user && sellerLoc) ? Math.round(distanceKm(user, sellerLoc)) : null;
  return { ...item, distanceKm: dist, sellerLocation: sellerLoc };
}

export function listingsForCategory(categoryId, userLocationId) {
  return LISTINGS_BUY
    .filter(l => l.category === categoryId)
    .map(l => withDistance(l, userLocationId))
    .sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
}

export function sellListingsNearby(userLocationId) {
  return LISTINGS_SELL
    .map(l => withDistance(l, userLocationId))
    .sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
}
