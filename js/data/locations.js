// locations.js — Indian villages/districts with rough coordinates and climate hint.
// Used for weather, mandi distance, and onboarding location pick.

export const LOCATIONS = [
  { id: "guwahati",    name: { en: "Guwahati",     hi: "गुवाहाटी",    as: "গুৱাহাটী" },     state: "Assam",         lat: 26.14, lon: 91.73, climate: "humid-subtropical" },
  { id: "jorhat",      name: { en: "Jorhat",       hi: "जोरहाट",      as: "যোৰহাট" },       state: "Assam",         lat: 26.75, lon: 94.21, climate: "humid-subtropical" },
  { id: "tezpur",      name: { en: "Tezpur",       hi: "तेजपुर",      as: "তেজপুৰ" },       state: "Assam",         lat: 26.63, lon: 92.79, climate: "humid-subtropical" },
  { id: "silchar",     name: { en: "Silchar",      hi: "सिलचर",       as: "শিলচৰ" },        state: "Assam",         lat: 24.82, lon: 92.79, climate: "humid-subtropical" },
  { id: "varanasi",    name: { en: "Varanasi",     hi: "वाराणसी",     as: "বাৰাণসী" },      state: "Uttar Pradesh", lat: 25.32, lon: 82.97, climate: "subtropical" },
  { id: "lucknow",     name: { en: "Lucknow",      hi: "लखनऊ",        as: "লখনৌ" },         state: "Uttar Pradesh", lat: 26.85, lon: 80.95, climate: "subtropical" },
  { id: "patna",       name: { en: "Patna",        hi: "पटना",        as: "পাটনা" },        state: "Bihar",         lat: 25.59, lon: 85.14, climate: "subtropical" },
  { id: "bhagalpur",   name: { en: "Bhagalpur",    hi: "भागलपुर",     as: "ভাগলপুৰ" },      state: "Bihar",         lat: 25.24, lon: 86.97, climate: "subtropical" },
  { id: "nashik",      name: { en: "Nashik",       hi: "नाशिक",       as: "নাছিক" },        state: "Maharashtra",   lat: 19.99, lon: 73.79, climate: "semi-arid" },
  { id: "pune",        name: { en: "Pune",         hi: "पुणे",        as: "পুণে" },         state: "Maharashtra",   lat: 18.52, lon: 73.86, climate: "semi-arid" },
  { id: "indore",      name: { en: "Indore",       hi: "इंदौर",       as: "ইন্দোৰ" },       state: "Madhya Pradesh",lat: 22.72, lon: 75.86, climate: "semi-arid" },
  { id: "bhopal",      name: { en: "Bhopal",       hi: "भोपाल",       as: "ভোপাল" },        state: "Madhya Pradesh",lat: 23.26, lon: 77.41, climate: "semi-arid" },
  { id: "ludhiana",    name: { en: "Ludhiana",     hi: "लुधियाना",    as: "লুধিয়ানা" },     state: "Punjab",        lat: 30.90, lon: 75.86, climate: "semi-arid" },
  { id: "amritsar",    name: { en: "Amritsar",     hi: "अमृतसर",      as: "অমৃতসৰ" },       state: "Punjab",        lat: 31.63, lon: 74.87, climate: "semi-arid" },
  { id: "hisar",       name: { en: "Hisar",        hi: "हिसार",       as: "হিচাৰ" },        state: "Haryana",       lat: 29.15, lon: 75.72, climate: "semi-arid" },
  { id: "jaipur",      name: { en: "Jaipur",       hi: "जयपुर",       as: "জয়পুৰ" },       state: "Rajasthan",     lat: 26.91, lon: 75.79, climate: "arid" },
  { id: "kota",        name: { en: "Kota",         hi: "कोटा",        as: "কোটা" },         state: "Rajasthan",     lat: 25.21, lon: 75.86, climate: "arid" },
  { id: "kolkata",     name: { en: "Kolkata",      hi: "कोलकाता",     as: "কলকাতা" },       state: "West Bengal",   lat: 22.57, lon: 88.36, climate: "humid-subtropical" },
  { id: "darjeeling",  name: { en: "Darjeeling",   hi: "दार्जिलिंग",  as: "ডাৰ্জিলিং" },     state: "West Bengal",   lat: 27.04, lon: 88.26, climate: "temperate" },
  { id: "bengaluru",   name: { en: "Bengaluru",    hi: "बेंगलुरु",    as: "বেংগালুৰু" },    state: "Karnataka",     lat: 12.97, lon: 77.59, climate: "tropical-savanna" },
  { id: "mysuru",      name: { en: "Mysuru",       hi: "मैसूर",       as: "মহীশূৰ" },       state: "Karnataka",     lat: 12.30, lon: 76.65, climate: "tropical-savanna" },
  { id: "coimbatore",  name: { en: "Coimbatore",   hi: "कोयंबटूर",    as: "কইম্বটোৰ" },     state: "Tamil Nadu",    lat: 11.02, lon: 76.96, climate: "tropical-savanna" },
  { id: "madurai",     name: { en: "Madurai",      hi: "मदुरै",       as: "মাদুৰাই" },      state: "Tamil Nadu",    lat: 9.93,  lon: 78.12, climate: "tropical-savanna" },
  { id: "hyderabad",   name: { en: "Hyderabad",    hi: "हैदराबाद",    as: "হায়দৰাবাদ" },    state: "Telangana",     lat: 17.39, lon: 78.49, climate: "tropical-savanna" },
  { id: "warangal",    name: { en: "Warangal",     hi: "वारंगल",      as: "ৱাৰাংগল" },      state: "Telangana",     lat: 17.97, lon: 79.59, climate: "tropical-savanna" },
];

export const LOCATION_INDEX = Object.fromEntries(LOCATIONS.map(l => [l.id, l]));
export function getLocation(id) { return LOCATION_INDEX[id]; }

// Haversine distance (km) — used to mark "near you" vs "far"
export function distanceKm(a, b) {
  if (!a || !b) return Infinity;
  const R = 6371;
  const toRad = (x) => x * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat), lat2 = toRad(b.lat);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
