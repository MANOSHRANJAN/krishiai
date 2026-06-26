// schemes.js — Indian government schemes for farmers.
// Each: id, name (en/hi/as), kind, benefit, eligibility (rules), tags (for matching),
// applySteps[], officialUrl, helpline, validForCrops (optional).

export const SCHEMES = [
  {
    id: "pm-kisan",
    name: {
      en: "PM-Kisan Samman Nidhi",
      hi: "पीएम-किसान सम्मान निधि",
      as: "পিএম-কিষাণ সন্মান নিধি",
    },
    kind: "income-support",
    benefit: {
      en: "₹6,000 per year (₹2,000 every 4 months) direct to bank account.",
      hi: "₹6,000 हर साल (हर 4 महीने ₹2,000) सीधे बैंक खाते में।",
      as: "বছৰি ₹৬,০০০ (৪ মাহত ₹২,০০০) প্ৰত্যক্ষ বেংক একাউণ্টত।",
    },
    eligibility: {
      en: "All landholding farmer families. Excludes income-tax payers, govt employees, professionals, MPs/MLAs.",
      hi: "सभी जमीन वाले किसान परिवार। आयकर भरने वाले, सरकारी कर्मचारी, पेशेवर, MP/MLA पात्र नहीं।",
      as: "ভূমি থকা সকলো খেতিয়ক পৰিয়াল। আয়কৰ দিওঁতা, চৰকাৰী কৰ্মচাৰী, পেছাদাৰ, MP/MLA যোগ্য নহয়।",
    },
    rules: { needsLand: true, allFarmers: true },
    tags: ["income", "all"],
    applySteps: {
      en: [
        "Go to pmkisan.gov.in",
        "Click 'Farmers Corner' → 'New Farmer Registration'",
        "Enter Aadhaar and details, upload land record",
        "Track status with your Aadhaar on the same site",
      ],
      hi: [
        "pmkisan.gov.in पर जाएँ",
        "'किसान कॉर्नर' → 'न्यू फार्मर रजिस्ट्रेशन' दबाएँ",
        "आधार और विवरण भरें, ज़मीन का पर्चा अपलोड करें",
        "स्थिति वहीं आधार से देखें",
      ],
      as: [
        "pmkisan.gov.in লৈ যাওক",
        "'Farmers Corner' → 'New Farmer Registration'",
        "আধাৰ আৰু বিৱৰণ দিয়ক, ভূমিৰ নথি আপলোড কৰক",
        "স্থিতি একে চাইটতে আধাৰৰে চাওক",
      ],
    },
    officialUrl: "https://pmkisan.gov.in",
    helpline: "155261",
  },
  {
    id: "pmfby",
    name: {
      en: "PM Fasal Bima Yojana (Crop Insurance)",
      hi: "प्रधानमंत्री फसल बीमा योजना",
      as: "প্ৰধানমন্ত্ৰী ফচল বীমা আঁচনি",
    },
    kind: "insurance",
    benefit: {
      en: "Insurance for crop loss from drought, flood, pests. Farmer pays 1.5–5% premium; rest is subsidized.",
      hi: "सूखा, बाढ़, कीट से फसल नुकसान का बीमा। किसान 1.5–5% प्रीमियम देता है; बाकी सब्सिडी।",
      as: "খৰাং, বানপানী, পোকৰ পৰা শস্য ক্ষতিৰ বীমা। খেতিয়কে ১.৫–৫% প্ৰিমিয়াম দিয়ে; বাকীটো সবচিডি।",
    },
    eligibility: {
      en: "All farmers growing notified crops, including sharecroppers and tenants.",
      hi: "अधिसूचित फसल उगाने वाले सभी किसान, बटाईदार और किरायेदार किसान भी।",
      as: "অধিসূচিত শস্য খেতিৰ সকলো খেতিয়ক, ভাগচাষী আৰু ভাড়াতীয়াও।",
    },
    rules: { allFarmers: true, kharifOrRabi: true },
    tags: ["insurance", "risk", "all"],
    applySteps: {
      en: [
        "Visit pmfby.gov.in or your nearest bank/CSC",
        "Apply before cut-off date (varies by crop & state)",
        "Pay premium — debited from KCC account if linked",
        "Damage? Inform insurer + agri dept within 72 hours",
      ],
      hi: [
        "pmfby.gov.in या नजदीकी बैंक/CSC जाएँ",
        "कट-ऑफ तारीख से पहले आवेदन (फसल और राज्य के हिसाब से)",
        "प्रीमियम भरें — KCC जुड़ा हो तो खाते से कटेगा",
        "नुकसान हुआ तो 72 घंटे में बीमा कंपनी + कृषि विभाग को बताएँ",
      ],
      as: [
        "pmfby.gov.in বা ওচৰৰ বেংক/CSC লৈ যাওক",
        "কাট-অফ তাৰিখৰ আগতে আবেদন কৰক",
        "প্ৰিমিয়াম দিয়ক — KCC সংযুক্ত হ’লে স্বয়ংক্ৰিয় কাটিব",
        "ক্ষতি হ’লে ৭২ ঘন্টাৰ ভিতৰত জনাওক",
      ],
    },
    officialUrl: "https://pmfby.gov.in",
    helpline: "14447",
  },
  {
    id: "kcc",
    name: {
      en: "Kisan Credit Card (KCC)",
      hi: "किसान क्रेडिट कार्ड (KCC)",
      as: "কিষাণ ক্ৰেডিট কাৰ্ড (KCC)",
    },
    kind: "credit",
    benefit: {
      en: "Loan up to ₹3 lakh @ 4% (with timely repayment) for inputs, seeds, equipment.",
      hi: "₹3 लाख तक का कर्ज़ 4% पर (समय पर चुकाने पर) — बीज, खाद, औज़ार के लिए।",
      as: "₹৩ লাখলৈকে ৪% সুদত (সময়মতে শোধ কৰিলে) — বীজ, সাৰ, সঁজুলিৰ বাবে।",
    },
    eligibility: {
      en: "All farmers — owners, sharecroppers, tenant farmers, SHGs of farmers.",
      hi: "सभी किसान — मालिक, बटाईदार, किरायेदार किसान, किसान SHGs।",
      as: "সকলো খেতিয়ক — মালিক, ভাগচাষী, ভাড়াতীয়া, খেতিয়ক SHGs।",
    },
    rules: { allFarmers: true },
    tags: ["loan", "credit", "all"],
    applySteps: {
      en: [
        "Visit any commercial bank, RRB, or cooperative bank",
        "Carry: Aadhaar, land record (RoR), passport photo",
        "Fill simplified KCC form (one page)",
        "Disbursal usually within 14 days",
      ],
      hi: [
        "किसी भी बैंक, RRB या सहकारी बैंक जाएँ",
        "साथ ले जाएँ: आधार, ज़मीन का RoR, पासपोर्ट फोटो",
        "एक-पेज का सरल KCC फॉर्म भरें",
        "आमतौर पर 14 दिन में मिल जाता है",
      ],
      as: [
        "যিকোনো বেংক, RRB বা সমবায় বেংকলৈ যাওক",
        "লগত: আধাৰ, ভূমিৰ RoR, পাছপ’ৰ্ট ফটো",
        "এক-পৃষ্ঠাৰ সৰল KCC ফৰ্ম পূৰণ কৰক",
        "সাধাৰণতে ১৪ দিনৰ ভিতৰত পায়",
      ],
    },
    officialUrl: "https://www.myscheme.gov.in/schemes/kcc",
    helpline: "1800-180-1551",
  },
  {
    id: "pmksy",
    name: {
      en: "PMKSY — Drip & Sprinkler Subsidy",
      hi: "PMKSY — ड्रिप/स्प्रिंकलर सब्सिडी",
      as: "PMKSY — ড্ৰিপ/স্প্ৰিংকলাৰ সবচিডি",
    },
    kind: "subsidy",
    benefit: {
      en: "55% subsidy for small/marginal farmers, 45% for others on drip/sprinkler systems.",
      hi: "ड्रिप/स्प्रिंकलर पर छोटे/सीमांत किसानों को 55%, बाकी को 45% सब्सिडी।",
      as: "ড্ৰিপ/স্প্ৰিংকলাৰত সৰু/সীমান্ত খেতিয়কক ৫৫%, আনক ৪৫% সবচিডি।",
    },
    eligibility: {
      en: "All farmers with land record. Higher subsidy for SC/ST, small (1–2 ha) and marginal (<1 ha).",
      hi: "ज़मीन वाले सभी किसान। SC/ST, छोटे (1–2 हे) और सीमांत (<1 हे) को ज़्यादा सब्सिडी।",
      as: "ভূমি থকা সকলো খেতিয়ক। SC/ST, সৰু (১–২ হে) আৰু সীমান্ত (<১ হে) খেতিয়কক বেছি সবচিডি।",
    },
    rules: { needsLand: true },
    tags: ["irrigation", "subsidy", "water"],
    applySteps: {
      en: [
        "Visit your state horticulture / agri department office",
        "Submit application with Aadhaar, RoR, bank passbook copy",
        "Field officer inspects and approves",
        "Pay your share to the empanelled vendor; subsidy goes to vendor",
      ],
      hi: [
        "अपने राज्य के उद्यान/कृषि विभाग कार्यालय जाएँ",
        "आधार, RoR, बैंक पासबुक की कॉपी के साथ आवेदन दें",
        "अधिकारी निरीक्षण कर मंजूरी देगा",
        "अपना हिस्सा अनुमोदित विक्रेता को दें; सब्सिडी सीधे विक्रेता को",
      ],
      as: [
        "ৰাজ্যৰ উদ্যান/কৃষি বিভাগৰ কাৰ্যালয়লৈ যাওক",
        "আধাৰ, RoR, বেংক পাছবুকৰ কপি লৈ আবেদন কৰক",
        "বিষয়াই পৰিদৰ্শন কৰি অনুমোদন দিব",
        "নিজৰ অংশ অনুমোদিত বিক্ৰেতাক দিয়ক",
      ],
    },
    officialUrl: "https://pmksy.gov.in",
    helpline: "1800-180-1551",
  },
  {
    id: "soil-health-card",
    name: {
      en: "Soil Health Card Scheme",
      hi: "मृदा स्वास्थ्य कार्ड योजना",
      as: "মাটিৰ স্বাস্থ্য কাৰ্ড আঁচনি",
    },
    kind: "advisory",
    benefit: {
      en: "Free soil test and a card with nutrient status + fertilizer dose for your crop — every 3 years.",
      hi: "मुफ्त मिट्टी जाँच और कार्ड — नाइट्रोजन/फॉस्फोरस/पोटाश और खाद की मात्रा। हर 3 साल।",
      as: "বিনামূলীয়া মাটি পৰীক্ষা আৰু কাৰ্ড — পুষ্টি অৱস্থা আৰু সাৰৰ মাত্ৰা। প্ৰতি ৩ বছৰত।",
    },
    eligibility: {
      en: "All farmers.",
      hi: "सभी किसान।",
      as: "সকলো খেতিয়ক।",
    },
    rules: { allFarmers: true },
    tags: ["soil", "free", "all"],
    applySteps: {
      en: [
        "Visit nearest Krishi Vigyan Kendra (KVK) or block agri office",
        "Submit sample collection request",
        "Officer collects 8–10 sub-samples from your field",
        "Card delivered within 30 days",
      ],
      hi: [
        "नजदीकी KVK या ब्लॉक कृषि कार्यालय जाएँ",
        "नमूना संग्रह अनुरोध दें",
        "अधिकारी 8–10 जगहों से नमूना ले जाएगा",
        "30 दिन में कार्ड मिलेगा",
      ],
      as: [
        "ওচৰৰ KVK বা ব্লক কৃষি কাৰ্যালয়লৈ যাওক",
        "নমুনা সংগ্ৰহৰ অনুৰোধ দিয়ক",
        "বিষয়াই ৮–১০ ঠাইৰ পৰা নমুনা লব",
        "৩০ দিনৰ ভিতৰত কাৰ্ড পাব",
      ],
    },
    officialUrl: "https://soilhealth.dac.gov.in",
    helpline: "1800-180-1551",
  },
  {
    id: "enam",
    name: {
      en: "eNAM — Online Mandi",
      hi: "ई-नाम — ऑनलाइन मंडी",
      as: "ই-নাম — অনলাইন মন্দি",
    },
    kind: "market",
    benefit: {
      en: "Sell your produce on a national online auction — get bids from buyers across states.",
      hi: "अपनी फसल को राष्ट्रीय ऑनलाइन नीलामी पर बेचें — कई राज्यों के खरीदार बोली लगाते हैं।",
      as: "নিজৰ ফচল ৰাষ্ট্ৰীয় অনলাইন নিলামত বিক্ৰী কৰক — বহু ৰাজ্যৰ ক্ৰেতাই বিড দিয়ে।",
    },
    eligibility: {
      en: "Farmers registered at any of 1,000+ eNAM mandis.",
      hi: "1,000+ ई-नाम मंडियों में पंजीकृत किसान।",
      as: "১,০০০+ ই-নাম মন্দিত পঞ্জীয়নভুক্ত খেতিয়ক।",
    },
    rules: { allFarmers: true },
    tags: ["market", "sell", "price"],
    applySteps: {
      en: [
        "Register at enam.gov.in or your nearest APMC mandi",
        "Carry produce to an eNAM mandi gate",
        "Get free quality grading",
        "Watch bids on phone, accept best offer; payment direct to bank",
      ],
      hi: [
        "enam.gov.in या नज़दीकी APMC मंडी पर पंजीकरण करें",
        "ई-नाम मंडी द्वार पर फसल लाएँ",
        "मुफ्त गुणवत्ता ग्रेडिंग कराएँ",
        "फोन पर बोली देखें, सबसे अच्छी मंज़ूर करें; पैसा सीधे बैंक",
      ],
      as: [
        "enam.gov.in বা ওচৰৰ APMC মন্দিত পঞ্জীয়ন কৰক",
        "ই-নাম মন্দিৰ দুৱাৰলৈ ফচল আনক",
        "বিনামূলীয়া গুণমান গ্ৰেডিং কৰক",
        "ফোনত বিড চাওক, সৰ্বোত্তম গ্ৰহণ কৰক; পইছা প্ৰত্যক্ষ বেংকলৈ",
      ],
    },
    officialUrl: "https://enam.gov.in",
    helpline: "1800-270-0224",
  },
  {
    id: "pm-kusum",
    name: {
      en: "PM-KUSUM — Solar Pumps & Power",
      hi: "पीएम-कुसुम — सोलर पंप व बिजली",
      as: "পিএম-কুসুম — সৌৰ পাম্প আৰু বিদ্যুৎ",
    },
    kind: "subsidy",
    benefit: {
      en: "60% subsidy on solar irrigation pumps. Or set up solar plant on barren land and sell power to DISCOM.",
      hi: "सोलर सिंचाई पंप पर 60% सब्सिडी। या बंजर ज़मीन पर सोलर प्लांट लगाकर बिजली बेचें।",
      as: "সৌৰ জলসিঞ্চন পাম্পত ৬০% সবচিডি। অথবা পতিত ভূমিত সৌৰ প্লাণ্ট স্থাপন কৰি বিদ্যুৎ বিক্ৰী কৰক।",
    },
    eligibility: {
      en: "Farmers, FPOs, water user associations. Pump capacity 2–10 HP under Component-B.",
      hi: "किसान, FPO, जल उपयोगकर्ता संघ। कंपोनेंट-B में 2–10 HP तक के पंप।",
      as: "খেতিয়ক, FPO, পানী ব্যৱহাৰকাৰী সমিতি। কম্পনেণ্ট-Bত ২–১০ HPৰ পাম্প।",
    },
    rules: { needsLand: true },
    tags: ["solar", "irrigation", "subsidy"],
    applySteps: {
      en: [
        "Visit pmkusum.mnre.gov.in or your state nodal agency",
        "Apply with Aadhaar, RoR, electricity bill",
        "Pay your share (~30%); state adds 30%; centre 30%",
        "Empanelled vendor installs the pump",
      ],
      hi: [
        "pmkusum.mnre.gov.in या राज्य नोडल एजेंसी जाएँ",
        "आधार, RoR, बिजली बिल के साथ आवेदन",
        "अपना हिस्सा (~30%) दें; राज्य 30%; केंद्र 30%",
        "अनुमोदित विक्रेता पंप लगाएगा",
      ],
      as: [
        "pmkusum.mnre.gov.in বা ৰাজ্যিক নোডেল এজেন্সীলৈ যাওক",
        "আধাৰ, RoR, বিদ্যুৎ বিল লৈ আবেদন কৰক",
        "নিজৰ ভাগ (~৩০%) দিয়ক; ৰাজ্য ৩০%; কেন্দ্ৰ ৩০%",
        "অনুমোদিত বিক্ৰেতাই পাম্প লগাব",
      ],
    },
    officialUrl: "https://pmkusum.mnre.gov.in",
    helpline: "1800-180-3333",
  },
  {
    id: "rkvy",
    name: {
      en: "Rashtriya Krishi Vikas Yojana",
      hi: "राष्ट्रीय कृषि विकास योजना",
      as: "ৰাষ্ট্ৰীয় কৃষি বিকাশ আঁচনি",
    },
    kind: "subsidy",
    benefit: {
      en: "Funds for horticulture, organic farming, agri-startups, post-harvest infrastructure.",
      hi: "बागवानी, जैविक खेती, एग्री-स्टार्टअप, फसल-कटाई बाद ढाँचे के लिए फंड।",
      as: "উদ্যান, জৈৱিক খেতি, কৃষি ষ্টাৰ্টআপ, ফচল কটাৰ পিছৰ আন্তঃগাঁথনিৰ বাবে পুঁজি।",
    },
    eligibility: {
      en: "Farmers, FPOs, startups, cooperatives — through state agri department.",
      hi: "किसान, FPO, स्टार्टअप, सहकारी — राज्य कृषि विभाग के माध्यम से।",
      as: "খেতিয়ক, FPO, ষ্টাৰ্টআপ, সমবায় — ৰাজ্যিক কৃষি বিভাগৰ যোগেদি।",
    },
    rules: { allFarmers: true },
    tags: ["subsidy", "infrastructure", "organic", "horticulture"],
    applySteps: {
      en: [
        "Check your state's RKVY portal for active calls",
        "Submit a project proposal",
        "District/state committee evaluates",
        "Funds released in tranches against milestones",
      ],
      hi: [
        "अपने राज्य के RKVY पोर्टल पर सक्रिय कॉल देखें",
        "प्रोजेक्ट प्रस्ताव दें",
        "ज़िला/राज्य समिति मूल्यांकन करती है",
        "मील के पत्थर पर पैसा क़िस्तों में मिलता है",
      ],
      as: [
        "ৰাজ্যৰ RKVY পৰ্টালত সক্ৰিয় ক'ল চাওক",
        "প্ৰকল্পৰ প্ৰস্তাৱ দিয়ক",
        "জিলা/ৰাজ্য সমিতিয়ে মূল্যাঙ্কন কৰে",
        "মাইলস্ট’ন অনুসৰি কিস্তিত পুঁজি মুক্ত হয়",
      ],
    },
    officialUrl: "https://rkvy.nic.in",
    helpline: "1800-180-1551",
  },
];

// Match schemes against user profile. Returns sorted by relevance.
// profile: { hasLand: true, crops: [...], state: "Assam" }
export function rankSchemes(profile) {
  const p = profile || {};
  return SCHEMES.map(s => {
    let score = 0;
    if (s.rules.allFarmers) score += 2;
    if (s.rules.needsLand && p.hasLand !== false) score += 1;
    // Boost income/insurance/credit always — universally relevant
    if (s.kind === "income-support" || s.kind === "insurance" || s.kind === "credit") score += 2;
    return { scheme: s, score };
  }).sort((a, b) => b.score - a.score);
}

export function getScheme(id) {
  return SCHEMES.find(s => s.id === id);
}
