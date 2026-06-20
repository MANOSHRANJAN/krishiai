// qa.js — knowledge base for the Farm Assistant.
// Each entry: id, tags (keywords matched against user query), q (sample question),
// crops (which crops it applies to), a (en/hi/as answers), source (label).
// Matching is keyword-based — multilingual, with synonyms.

export const KB = [
  {
    id: "yellow-leaves-tomato",
    tags: ["yellow", "leaves", "leaf", "पीली", "पीले", "पत्ती", "पत्तियाँ", "हालधीयা", "পাত", "tomato", "टमाटर", "বিলাহী"],
    q: { en: "Why are my tomato leaves turning yellow?", hi: "टमाटर की पत्तियाँ पीली क्यों हो रही हैं?", as: "মোৰ বিলাহীৰ পাত হালধীয়া কিয় হৈছে?" },
    crops: ["tomato"],
    a: {
      en: "Yellowing usually means nitrogen shortage, overwatering, or disease.\n• Check the soil — if waterlogged, drain it.\n• If yellowing starts from older leaves and the rest looks green, apply a urea spray (5g/litre).\n• If yellowing has dark spots, look at Plant Doctor — could be early blight.",
      hi: "पत्तियाँ पीली होने के 3 कारण होते हैं:\n• ज्यादा पानी — जड़ें सड़ रही हो सकती हैं।\n• नाइट्रोजन की कमी — यूरिया का छिड़काव करें (5 ग्राम/लीटर)।\n• बीमारी — अगर पीले के साथ गहरे धब्बे हैं तो फसल डॉक्टर में फोटो लें।",
      as: "পাত হালধীয়া হোৱাৰ ৩টা কাৰণ:\n• বেছি পানী — শিপা পচি যাব পাৰে।\n• নাইট্ৰজেনৰ অভাৱ — ইউৰিয়া ছিটিয়াওক (৫ গ্ৰাম/লিটাৰ)।\n• ৰোগ — দাগ আছে নেকি চাওক।",
    },
    source: { en: "ICAR field notes", hi: "ICAR के खेत निर्देश", as: "ICAR ক্ষেত্ৰ নিৰ্দেশ" },
  },
  {
    id: "when-water-rice",
    tags: ["water", "watering", "irrigation", "पानी", "सिंचाई", "পানী", "rice", "धान", "ধান", "paddy"],
    q: { en: "How often should I water my paddy field?", hi: "धान के खेत में कब-कब पानी देना चाहिए?", as: "ধানৰ পথাৰত কিমান বাৰ পানী দিব লাগে?" },
    crops: ["rice"],
    a: {
      en: "Paddy needs different water at each stage:\n• Nursery: keep moist, no flooding.\n• Tillering: 2–5 cm standing water.\n• Panicle: 5 cm, never let it dry.\n• Grain filling: 2–3 cm, drain 10 days before harvest.",
      hi: "धान को अवस्था के हिसाब से पानी चाहिए:\n• नर्सरी: नम रखें, बाढ़ न।\n• कल्ले निकलने पर: 2–5 सेमी पानी।\n• बाली पर: 5 सेमी, सूखने न दें।\n• दाना भरने पर: 2–3 सेमी, कटाई से 10 दिन पहले निकालें।",
      as: "ধানৰ অৱস্থাৰ ওপৰত নিৰ্ভৰ কৰে:\n• পুলিঘৰ: তিতা ৰাখক, পানী জমা নকৰিব।\n• ৰিচা: ২–৫ চে.মি. পানী।\n• মুকুল: ৫ চে.মি., শুকাব নিদিব।\n• শস্য ভৰোৱা: ২–৩ চে.মি., কটাৰ ১০ দিন আগতে উলিয়াওক।",
    },
    source: { en: "TNAU rice agronomy", hi: "TNAU धान सलाह", as: "TNAU ধান পৰামৰ্শ" },
  },
  {
    id: "white-bugs-cotton",
    tags: ["white", "bug", "insect", "whitefly", "सफेद", "मक्खी", "बग", "बरूट", "बग", "बीमार", "बग्ज", "मधुमक्खी", "बग", "बग", "বগা", "মাখি", "পোক", "cotton", "कपास", "কপাহ"],
    q: { en: "Small white bugs on my cotton — what should I do?", hi: "कपास पर सफेद मक्खी हैं — क्या करूँ?", as: "কপাহত বগা মাখি — কি কৰিম?" },
    crops: ["cotton"],
    a: {
      en: "Whiteflies on cotton spread leaf curl virus.\n• Yellow sticky traps: 8 per acre.\n• Spray neem oil 5ml/litre + soap, weekly.\n• If still high, use Imidacloprid 17.8% SL @ 0.3 ml/litre.\n• Don't spray in flowering hours — bees.",
      hi: "कपास पर सफेद मक्खी पत्ती मरोड़ रोग फैलाती है।\n• पीले चिपचिपे जाल: 8 प्रति एकड़।\n• हफ्ते में नीम तेल 5 मिली/लीटर + साबुन।\n• ज्यादा होने पर इमिडाक्लोप्रिड 17.8% @ 0.3 मिली/लीटर।\n• फूल के समय छिड़काव न करें — मधुमक्खियाँ।",
      as: "কপাহত বগা মাখিয়ে পাত পকোৱা ৰোগ বিয়পায়।\n• হালধীয়া আঠাযুক্ত ফান্দ: একৰত ৮টা।\n• সপ্তাহত নিম তেল ৫ মিলি/লিটাৰ + চাবোন।\n• বহুত হ’লে ইমিডাক্লোপ্ৰিড ০.৩ মিলি/লিটাৰ।\n• ফুল ফুলোতে নিছিটিয়াব — মৌমাখি।",
    },
    source: { en: "Cotton IPM Manual", hi: "कपास IPM पुस्तिका", as: "কপাহ IPM পুস্তিকা" },
  },
  {
    id: "best-time-sow-wheat",
    tags: ["sow", "sowing", "plant", "when", "बुवाई", "बोना", "ৰোপণ", "wheat", "गेहूँ", "ঘেঁহু"],
    q: { en: "When should I sow wheat?", hi: "गेहूँ कब बोएँ?", as: "ঘেঁহু কেতিয়া ৰোপণ কৰিম?" },
    crops: ["wheat"],
    a: {
      en: "Wheat is a Rabi crop. Best window: 25 October – 15 November.\n• Sowing after 25 November cuts yield by ~1% per day delay.\n• Soil temperature should be 20–22°C.\n• Use 100 kg seed/hectare for line sowing.",
      hi: "गेहूँ रबी फसल है। बुवाई का सबसे अच्छा समय: 25 अक्टूबर से 15 नवंबर।\n• 25 नवंबर के बाद हर दिन की देरी से उपज ~1% कम।\n• मिट्टी का तापमान 20–22°C होना चाहिए।\n• कतार बुवाई के लिए 100 किलो बीज/हेक्टेयर।",
      as: "ঘেঁহু এক ৰবী শস্য। ভাল সময়: ২৫ অক্টোবৰ – ১৫ নৱেম্বৰ।\n• ২৫ নৱেম্বৰৰ পিছত প্ৰতিদিনৰ বিলম্বে ফলন ১% কমায়।\n• মাটিৰ উষ্ণতা ২০–২২°C হোৱা উচিত।\n• শাৰীৰে বুনিবলৈ ১০০ কিলো বীজ/হেক্টৰ।",
    },
    source: { en: "ICAR–IIWBR", hi: "ICAR–IIWBR", as: "ICAR–IIWBR" },
  },
  {
    id: "fertilizer-tomato",
    tags: ["fertilizer", "khaad", "खाद", "उर्वरक", "সাৰ", "tomato", "टमाटर", "বিলাহী"],
    q: { en: "What fertilizer should I give my tomato plants?", hi: "टमाटर में कौन-सी खाद डालूँ?", as: "বিলাহীত কি সাৰ দিম?" },
    crops: ["tomato"],
    a: {
      en: "Tomato needs change with stage:\n• Transplanting: DAP 30 kg/acre + FYM 2 tonnes/acre.\n• Vegetative: Urea 20 kg/acre split.\n• Flowering: 19:19:19 foliar spray.\n• Fruiting: MOP 25 kg/acre.\nDon't dump everything together.",
      hi: "टमाटर को अवस्था के हिसाब से चाहिए:\n• रोपण पर: DAP 30 किलो/एकड़ + गोबर खाद 2 टन/एकड़।\n• बढ़त पर: यूरिया 20 किलो/एकड़ बाँटकर।\n• फूल पर: 19:19:19 छिड़काव।\n• फल पर: MOP 25 किलो/एकड़।\nएक साथ सब न डालें।",
      as: "বিলাহীক অৱস্থা অনুযায়ী লাগে:\n• ৰোপণত: DAP ৩০ কিলো/একৰ + গোবৰ ২ টন/একৰ।\n• বৃদ্ধিত: ইউৰিয়া ২০ কিলো/একৰ ভাগ কৰি।\n• ফুলত: ১৯:১৯:১৯ ছিটিয়াওক।\n• ফলত: MOP ২৫ কিলো/একৰ।\nএবাৰতে নিদিব।",
    },
    source: { en: "ICAR-IIVR", hi: "ICAR-IIVR", as: "ICAR-IIVR" },
  },
  {
    id: "rain-spray",
    tags: ["rain", "spray", "बारिश", "छिड़काव", "बरसात", "বৰষুণ", "ছিটিয়াও"],
    q: { en: "Should I spray pesticide if rain is coming?", hi: "अगर बारिश होने वाली है तो छिड़काव करूँ?", as: "বৰষুণ আহিব নেকি — তেতিয়াও ছিটিয়াম নেকি?" },
    crops: [],
    a: {
      en: "No — skip the spray.\n• Rain within 4 hours washes the pesticide off.\n• Spray when wind is below 10 km/h, no rain forecast for 6 hours.\n• Best window: early morning or evening.",
      hi: "नहीं — छिड़काव टाल दें।\n• 4 घंटे में बारिश हुई तो दवा बह जाएगी।\n• हवा 10 किमी/घंटा से कम हो, 6 घंटे बारिश का अनुमान न हो।\n• सही समय: सुबह जल्दी या शाम।",
      as: "নাই — ছিটিয়োৱা পিছালৈ থওক।\n• ৪ ঘন্টাৰ ভিতৰত বৰষুণ হ’লে ঔষধ ধুই যাব।\n• বতাহ ১০ কিমি/ঘন্টাতকৈ কম, ৬ ঘন্টা বৰষুণ নহোৱা সময়ত ছিটিয়াওক।\n• ভাল সময়: ৰাতিপুৱা বা সন্ধ্যা।",
    },
    source: { en: "Krishi Vigyan Kendra", hi: "कृषि विज्ञान केंद्र", as: "কৃষি বিজ্ঞান কেন্দ্ৰ" },
  },
  {
    id: "soil-test",
    tags: ["soil", "test", "मिट्टी", "जाँच", "মাটি", "পৰীক্ষা"],
    q: { en: "How do I get my soil tested?", hi: "मिट्टी की जाँच कैसे कराऊँ?", as: "মাটিৰ পৰীক্ষা কেনেকৈ কৰিম?" },
    crops: [],
    a: {
      en: "Visit the nearest Krishi Vigyan Kendra (KVK) or Soil Health Centre.\n• Take 8–10 samples from 6 inches depth across the field.\n• Mix, dry in shade, take 500 g.\n• Government soil cards are free under Soil Health Card scheme.",
      hi: "नजदीकी कृषि विज्ञान केंद्र (KVK) या मिट्टी स्वास्थ्य केंद्र जाएँ।\n• खेत में 8–10 जगहों से 6 इंच गहराई से नमूना लें।\n• मिलाकर छाँव में सुखाएँ, 500 ग्राम लें।\n• सॉइल हेल्थ कार्ड योजना में सरकारी कार्ड मुफ्त मिलते हैं।",
      as: "ওচৰৰ KVK বা মাটিৰ স্বাস্থ্য কেন্দ্ৰলৈ যাওক।\n• পথাৰৰ ৮–১০ ঠাইৰ পৰা ৬ ইঞ্চি গভীৰতাৰ নমুনা লওক।\n• মিহলাই ছাঁত শুকুৱাই ৫০০ গ্ৰাম লওক।\n• Soil Health Card আঁচনিত চৰকাৰী কাৰ্ড বিনামূলীয়া।",
    },
    source: { en: "Soil Health Card Scheme", hi: "मृदा स्वास्थ्य कार्ड योजना", as: "মাটিৰ স্বাস্থ্য কাৰ্ড আঁচনি" },
  },
  {
    id: "best-price-sell",
    tags: ["price", "sell", "मंडी", "कीमत", "बेचना", "মন্দি", "দাম", "বিক্ৰী"],
    q: { en: "Where should I sell for the best price?", hi: "अच्छी कीमत के लिए कहाँ बेचूँ?", as: "ভাল দামত ক’ত বিক্ৰী কৰিম?" },
    crops: [],
    a: {
      en: "Open the Mandi page in this app — it shows prices in nearby markets.\n• Compare with transport cost before deciding.\n• Try eNAM portal for online auction in major mandis.\n• Hold for 1–2 weeks if trend is going up and you have storage.",
      hi: "इसी ऐप में मंडी पेज खोलें — आसपास की मंडियों के भाव दिखेंगे।\n• तय करते समय परिवहन का खर्च भी जोड़ें।\n• बड़ी मंडियों के लिए eNAM पोर्टल पर ऑनलाइन बोली देखें।\n• अगर भाव बढ़ रहा है और भंडारण है, तो 1–2 हफ्ते रोकें।",
      as: "এই এপৰ মন্দি পৃষ্ঠা খোলক — ওচৰৰ মন্দিৰ দাম দেখুৱায়।\n• সিদ্ধান্ত লওঁতে পৰিবহণৰ খৰচো ধৰক।\n• ডাঙৰ মন্দিৰ বাবে eNAM পৰ্টালত নিলাম চাওক।\n• দাম বঢ়ি আছে আৰু সংৰক্ষণ আছে যদি, ১–২ সপ্তাহ ৰাখক।",
    },
    source: { en: "eNAM portal", hi: "eNAM पोर्टल", as: "eNAM পৰ্টাল" },
  },
  {
    id: "weed-control",
    tags: ["weed", "weeds", "घास", "खरपतवार", "আগাছা"],
    q: { en: "How to control weeds without chemicals?", hi: "बिना केमिकल खरपतवार कैसे हटाएँ?", as: "ৰাসায়নিক নিদিয়াকৈ আগাছা কেনেকৈ আঁতৰাম?" },
    crops: [],
    a: {
      en: "• Mulch with rice straw or sugarcane trash — cuts weeds 70%.\n• Hand-weed at 25 and 45 days.\n• Plant cover crops (sunhemp, dhaincha) before main crop.\n• Keep field ridges clean — weeds spread from there.",
      hi: "• धान की पुआल या गन्ने के अवशेष से पलवार — खरपतवार 70% कम।\n• 25 और 45 दिन पर हाथ से निराई।\n• मुख्य फसल से पहले ढैंचा/सनहेम्प की कवर फसल।\n• मेड़ साफ रखें — वहीं से खरपतवार फैलता है।",
      as: "• ধানৰ খেৰ বা কুঁহিয়াৰৰ ৰদ্দিৰে মালচ — আগাছা ৭০% কমে।\n• ২৫ আৰু ৪৫ দিনত হাতেৰে আগাছা পেলাওক।\n• মূল ফচলৰ আগতে ধইঞ্চা/চানহেম্প বোৱক।\n• ভেটি পৰিষ্কাৰ ৰাখক — তাৰ পৰাই আগাছা বিয়পে।",
    },
    source: { en: "Organic farming guide", hi: "जैविक खेती मार्गदर्शिका", as: "জৈৱিক খেতি নিৰ্দেশনা" },
  },
  {
    id: "fall-armyworm-maize",
    tags: ["armyworm", "fall", "maize", "मक्का", "मक्के", "मकई", "मकर", "इल्ली", "कीड़ा", "মাকৈ", "পোক"],
    q: { en: "What to do about fall armyworm in maize?", hi: "मक्का में फॉल आर्मीवर्म का क्या करें?", as: "মাকৈত ফল আৰ্মিৱৰ্ম হ’লে কি কৰিম?" },
    crops: ["maize"],
    a: {
      en: "Fall armyworm hides in the leaf whorl.\n• Drop dry sand + ash mixture (9:1) into the whorl — clogs the larva.\n• Set 5 pheromone traps per acre.\n• Spray Emamectin benzoate 5% SG @ 0.4g/litre at sunset.\n• Scout fields weekly from 2-leaf stage.",
      hi: "फॉल आर्मीवर्म पत्ती की चोटी में छिपती है।\n• बालू + राख (9:1) चोटी में डालें — इल्ली घुट जाएगी।\n• 5 फेरोमोन ट्रैप प्रति एकड़।\n• शाम को इमामेक्टिन बेंजोएट 5% SG @ 0.4 ग्राम/लीटर।\n• 2-पत्ती से ही हफ्ते में खेत देखें।",
      as: "ফল আৰ্মিৱৰ্ম পাতৰ মাজত লুকাই থাকে।\n• বালি + ছাই (৯:১) মাজত পেলাওক।\n• একৰত ৫টা ফেৰোমন ফান্দ লগাওক।\n• সন্ধ্যাত ইমামেকটিন বেঞ্জএট ৫% SG @ ০.৪ গ্ৰাম/লিটাৰ ছিটিয়াওক।\n• ২-পাত অৱস্থাৰ পৰাই সপ্তাহত পথাৰ চাওক।",
    },
    source: { en: "ICAR-NBAIR", hi: "ICAR-NBAIR", as: "ICAR-NBAIR" },
  },
  {
    id: "pm-kisan",
    tags: ["pm", "kisan", "scheme", "subsidy", "योजना", "सब्सिडी", "किसान", "আঁচনি", "চৰকাৰ"],
    q: { en: "Am I eligible for PM-Kisan?", hi: "क्या मुझे PM-किसान मिलेगा?", as: "মোক PM-কিষাণ পাব নে?" },
    crops: [],
    a: {
      en: "PM-Kisan gives ₹6,000/year (₹2,000 every 4 months) to landholding farmer families.\n• Apply at pmkisan.gov.in or your nearest CSC.\n• Need: Aadhaar, land record, bank account.\n• Excluded: income tax payers, government employees, professionals.",
      hi: "PM-किसान योजना: हर साल ₹6,000 (हर 4 महीने ₹2,000) ज़मीन वाले किसान परिवारों को।\n• आवेदन pmkisan.gov.in या नज़दीकी CSC पर।\n• ज़रूरी: आधार, ज़मीन का पर्चा, बैंक खाता।\n• नहीं मिलेगा: आयकर भरने वाले, सरकारी कर्मचारी, पेशेवर।",
      as: "PM-কিষাণ আঁচনি: বছৰি ₹৬,০০০ (৪ মাহত ₹২,০০০) ভূমি থকা কৃষক পৰিয়ালক।\n• আবেদন pmkisan.gov.in বা CSCত।\n• লাগে: আধাৰ, ভূমিৰ নথি, বেংক একাউণ্ট।\n• নাপায়: আয়কৰ দিওঁতা, চৰকাৰী কৰ্মচাৰী, পেছাদাৰ।",
    },
    source: { en: "pmkisan.gov.in", hi: "pmkisan.gov.in", as: "pmkisan.gov.in" },
  },
  {
    id: "drip-irrigation",
    tags: ["drip", "irrigation", "टपक", "ड्रिप", "ফোঁটা", "জলসিঞ্চন"],
    q: { en: "Is drip irrigation worth it for a small farm?", hi: "छोटे खेत के लिए ड्रिप सिंचाई फायदेमंद है?", as: "সৰু পথাৰৰ বাবে ড্ৰিপ লাভজনক নে?" },
    crops: [],
    a: {
      en: "Drip can cut water use by 40–60% and increase yield 20–30% in vegetables, cotton, sugarcane.\n• Cost: ₹40,000–60,000 per acre.\n• Subsidy: 55–80% under PMKSY for small/marginal farmers.\n• Apply through state horticulture department.",
      hi: "ड्रिप 40–60% पानी बचाती है और सब्जी, कपास, गन्ने में 20–30% ज्यादा उपज।\n• कीमत: ₹40,000–60,000 प्रति एकड़।\n• PMKSY में छोटे किसानों को 55–80% सब्सिडी।\n• राज्य उद्यान विभाग से आवेदन करें।",
      as: "ড্ৰিপত ৪০–৬০% পানী সাশ্ৰয়, পাচলি, কপাহ, কুঁহিয়াৰত ২০–৩০% বেছি ফলন।\n• খৰচ: একৰত ₹৪০,০০০–৬০,০০০।\n• PMKSYত সৰু কৃষকক ৫৫–৮০% সবচিডি।\n• ৰাজ্যিক উদ্যান বিভাগৰ পৰা আবেদন কৰক।",
    },
    source: { en: "PMKSY guidelines", hi: "PMKSY दिशानिर्देश", as: "PMKSY নিৰ্দেশনা" },
  },
];

// Match against the user's question. Tokenize, count overlapping tags.
// If the user has a current crop, prefer entries that match it.
export function findAnswer(question, ctx) {
  if (!question) return null;
  const q = question.toLowerCase();
  const tokens = q.split(/[\s,।.\?\!]+/).filter(Boolean);
  let best = null;
  let bestScore = 0;
  for (const item of KB) {
    let score = 0;
    for (const tag of item.tags) {
      const t = tag.toLowerCase();
      if (q.includes(t)) score += 2;
      if (tokens.includes(t)) score += 1;
    }
    if (ctx && ctx.cropId && item.crops.includes(ctx.cropId)) score += 1.5;
    if (score > bestScore) { bestScore = score; best = item; }
  }
  if (bestScore < 2) return null;
  return best;
}

// Suggested quick questions on the assistant page, biased to current crop.
export function suggestedQuestions(ctx) {
  const lang = (ctx && ctx.lang) || "en";
  const cropId = ctx && ctx.cropId;
  const matches = KB.filter(k => !cropId || k.crops.length === 0 || k.crops.includes(cropId));
  return matches.slice(0, 6).map(k => ({ id: k.id, q: k.q[lang] || k.q.en }));
}
