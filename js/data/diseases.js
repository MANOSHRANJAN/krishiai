// diseases.js — Plant disease library for Indian smallholder crops.
// Each entry: id, name (en/hi/as), affects (crop ids), symptoms, organic[], chemical[], prevention[].

export const DISEASES = [
  {
    id: "early-blight",
    name: { en: "Early Blight", hi: "अगेती झुलसा", as: "প্ৰাথমিক ব্লাইট" },
    affects: ["tomato", "potato"],
    symptoms: {
      en: "Dark brown rings on lower leaves, yellowing around the rings.",
      hi: "नीचे की पत्तियों पर भूरे गोल धब्बे और किनारे पर पीलापन।",
      as: "তলৰ পাতত ৰঙা-ক'লা গোল দাগ আৰু কাষত হালধীয়া।",
    },
    severity: "caution",
    organic: {
      en: ["Spray neem oil 5 ml per litre water, every 7 days", "Remove and burn affected leaves"],
      hi: ["प्रति लीटर पानी में 5 मिली नीम तेल, हर 7 दिन में छिड़काव", "बीमार पत्तियाँ तोड़कर जला दें"],
      as: ["প্ৰতি লিটাৰ পানীত ৫ মিলি নিম তেল, ৭ দিনত এবাৰ ছিটিয়াওক", "আক্ৰান্ত পাত পেলাই জ্বলাই দিয়ক"],
    },
    chemical: {
      en: ["Mancozeb 75% WP @ 2g per litre, repeat after 10 days"],
      hi: ["मैंकोजेब 75% WP @ 2 ग्राम/लीटर, 10 दिन बाद दोहराएँ"],
      as: ["মেংকজেব ৭৫% WP @ ২ গ্ৰাম/লিটাৰ, ১০ দিনৰ পিছত পুনৰ"],
    },
    prevention: {
      en: ["Avoid overhead watering — water at the base", "Rotate crop next season"],
      hi: ["ऊपर से पानी न दें — जड़ पर सिंचाई करें", "अगले सीज़न में फसल बदलें"],
      as: ["ওপৰৰ পৰা পানী নিদিব — শিপাত পানী দিয়ক", "অহা ঋতুত খেতি সলনি কৰক"],
    },
  },
  {
    id: "late-blight",
    name: { en: "Late Blight", hi: "पछेती झुलसा", as: "শেহতীয়া ব্লাইট" },
    affects: ["tomato", "potato"],
    symptoms: {
      en: "Water-soaked grey-green patches turning brown, white fuzz under leaves.",
      hi: "पत्तियों पर पानी सी हरी-स्लेटी जगहें जो भूरी हो जाती हैं, पीछे सफेद फफूँद।",
      as: "পাতত পানীৰ দৰে সেউজীয়া-ছাইৰঙা দাগ ৰঙা হৈ যায়, পিছফালে বগা ফাং।",
    },
    severity: "urgent",
    organic: {
      en: ["Bordeaux mixture 1% spray", "Cut and remove infected plants immediately"],
      hi: ["बोर्डो मिश्रण 1% का छिड़काव", "बीमार पौधे तुरंत निकालें"],
      as: ["বৰ্ডো মিশ্ৰণ ১% ছিটিয়াওক", "আক্ৰান্ত গছ লগে লগে আঁতৰাওক"],
    },
    chemical: {
      en: ["Cymoxanil + Mancozeb @ 3g/litre", "Repeat every 7 days during humid weather"],
      hi: ["साइमोक्सानिल + मैंकोजेब @ 3 ग्राम/लीटर", "नम मौसम में हर 7 दिन"],
      as: ["চাইমক্সানিল + মেংকজেব @ ৩ গ্ৰাম/লিটাৰ", "আৰ্দ্ৰ বতৰত ৭ দিনত এবাৰ"],
    },
    prevention: {
      en: ["Plant resistant varieties", "Avoid dense planting", "Watch weather — strikes after cool wet nights"],
      hi: ["प्रतिरोधी किस्में बोएँ", "घनी बुवाई से बचें", "ठंडी बारिश वाली रात के बाद सतर्क रहें"],
      as: ["প্ৰতিৰোধী জাত ৰোপণ কৰক", "ঘন ৰোপণ এৰক", "শীতল আৰ্দ্ৰ ৰাতিৰ পিছত সাৱধান"],
    },
  },
  {
    id: "leaf-curl",
    name: { en: "Leaf Curl Virus", hi: "पत्ती मरोड़ रोग", as: "পাত পকোৱা ভাইৰাছ" },
    affects: ["tomato", "chilli", "cotton"],
    symptoms: {
      en: "Leaves curl upward and shrink, plant stays small, yield drops.",
      hi: "पत्तियाँ ऊपर मुड़कर सिकुड़ जाती हैं, पौधा छोटा रह जाता है।",
      as: "পাত ওপৰলৈ পকি সংকোচিত হয়, গছ সৰু হৈ থাকে।",
    },
    severity: "urgent",
    organic: {
      en: ["Spray neem oil to control whiteflies (the carrier)", "Use yellow sticky traps", "Remove infected plants"],
      hi: ["सफेद मक्खी (वाहक) के लिए नीम तेल छिड़कें", "पीला चिपचिपा जाल लगाएँ", "बीमार पौधे हटाएँ"],
      as: ["বগা মাখি (বাহক)ৰ বাবে নিম তেল ছিটিয়াওক", "হালধীয়া আঠাযুক্ত ফান্দ ব্যৱহাৰ কৰক", "আক্ৰান্ত গছ আঁতৰাওক"],
    },
    chemical: {
      en: ["Imidacloprid 17.8% SL @ 0.5 ml/litre against whiteflies"],
      hi: ["सफेद मक्खी के लिए इमिडाक्लोप्रिड 17.8% SL @ 0.5 मिली/लीटर"],
      as: ["বগা মাখিৰ বাবে ইমিডাক্লোপ্ৰিড ১৭.৮% SL @ ০.৫ মিলি/লিটাৰ"],
    },
    prevention: {
      en: ["Use virus-free seedlings", "Plant marigold as a trap crop", "Cover nursery with insect net"],
      hi: ["रोग-मुक्त पौधे लगाएँ", "किनारे पर गेंदा लगाएँ", "नर्सरी पर जाल बिछाएँ"],
      as: ["ৰোগমুক্ত পুলি ৰোপণ কৰক", "চাৰিও ফালে গেন্দা ফুল ৰোপণ কৰক", "পুলিঘৰত পোক জাল লগাওক"],
    },
  },
  {
    id: "rice-blast",
    name: { en: "Rice Blast", hi: "धान का झोंका रोग", as: "ধানৰ ব্লাষ্ট" },
    affects: ["rice"],
    symptoms: {
      en: "Diamond-shaped grey-white spots on leaves with brown borders, neck blackens.",
      hi: "पत्तियों पर हीरे जैसे ग्रे-सफेद धब्बे, किनारा भूरा, गर्दन काली।",
      as: "পাতত হীৰাৰ আকৃতিৰ ছাই-বগা দাগ, কাষ ৰঙা, ডিঙি ক'লা।",
    },
    severity: "urgent",
    organic: {
      en: ["Spray Trichoderma viride @ 5g/litre", "Apply silica via rice husk ash"],
      hi: ["ट्राइकोडर्मा विरिडी @ 5 ग्राम/लीटर", "धान की भूसी की राख डालें"],
      as: ["ট্ৰাইকোডাৰ্মা ভিৰিডি @ ৫ গ্ৰাম/লিটাৰ", "ধানৰ তুঁহ ভস্ম দিয়ক"],
    },
    chemical: {
      en: ["Tricyclazole 75% WP @ 0.6 g/litre at boot stage", "Repeat at flowering"],
      hi: ["ट्राइसाइक्लाजोल 75% WP @ 0.6 ग्राम/लीटर बूट अवस्था पर", "फूल अवस्था पर दोहराएँ"],
      as: ["ট্ৰাইচাইক্লাজল ৭৫% WP @ ০.৬ গ্ৰাম/লিটাৰ", "ফুলৰ সময়ত পুনৰ"],
    },
    prevention: {
      en: ["Use resistant varieties (e.g. Improved Sambha Mahsuri)", "Avoid excess nitrogen", "Drain field briefly mid-season"],
      hi: ["प्रतिरोधी किस्में लें", "ज़्यादा नाइट्रोजन न दें", "मध्य सीज़न में खेत सुखाएँ"],
      as: ["প্ৰতিৰোধী জাত ব্যৱহাৰ কৰক", "অধিক নাইট্ৰজেন এৰক", "মাজৰ সময়ত পথাৰ শুকাওক"],
    },
  },
  {
    id: "brown-spot",
    name: { en: "Brown Spot", hi: "धान का भूरा धब्बा", as: "ধানৰ ৰঙা দাগ" },
    affects: ["rice"],
    symptoms: {
      en: "Small oval brown spots on leaves, more in poor soil.",
      hi: "पत्तियों पर छोटे अंडाकार भूरे धब्बे, खराब मिट्टी में अधिक।",
      as: "পাতত সৰু ডিম্বাকৃতিৰ ৰঙা দাগ, দুৰ্বল মাটিত অধিক।",
    },
    severity: "caution",
    organic: {
      en: ["Apply potash via wood ash", "Foliar spray of cow urine 1:10"],
      hi: ["राख से पोटाश दें", "गौ-मूत्र 1:10 छिड़कें"],
      as: ["ভস্মৰ জৰিয়তে পটাশ দিয়ক", "গাইৰ মূত্ৰ ১:১০ ছিটিয়াওক"],
    },
    chemical: {
      en: ["Mancozeb @ 2g/litre at first sign"],
      hi: ["शुरुआत में मैंकोजेब @ 2 ग्राम/लीटर"],
      as: ["আৰম্ভণিতে মেংকজেব @ ২ গ্ৰাম/লিটাৰ"],
    },
    prevention: {
      en: ["Balance NPK", "Use treated seeds"],
      hi: ["संतुलित NPK दें", "बीज उपचार करें"],
      as: ["সন্তুলিত NPK দিয়ক", "বীজ সংস্কাৰ কৰক"],
    },
  },
  {
    id: "yellow-rust",
    name: { en: "Yellow Rust", hi: "पीला रतुआ", as: "হালধীয়া ৰাষ্ট" },
    affects: ["wheat"],
    symptoms: {
      en: "Yellow-orange powder in stripes along the leaf veins.",
      hi: "पत्तियों पर पीली-नारंगी धारियाँ, हाथ में रंग लग जाता है।",
      as: "পাতৰ শিৰাৰ লগে লগে হালধীয়া-কমলা ৰঙৰ ৰেখা।",
    },
    severity: "urgent",
    organic: {
      en: ["Sulphur dust 25 kg/acre", "Spray cow milk + jaggery 1:10"],
      hi: ["गंधक चूर्ण 25 किलो/एकड़", "गौ-दूध + गुड़ 1:10 छिड़काव"],
      as: ["গন্ধক চূৰ্ণ ২৫ কিলো/একৰ", "গাইৰ গাখীৰ + গুড় ১:১০ ছিটিয়াওক"],
    },
    chemical: {
      en: ["Propiconazole 25% EC @ 1 ml/litre", "Spray at first sign and again after 15 days"],
      hi: ["प्रोपिकोनाजोल 25% EC @ 1 मिली/लीटर", "पहली बार और 15 दिन बाद"],
      as: ["প্ৰপিকনাজ'ল ২৫% EC @ ১ মিলি/লিটাৰ", "প্ৰথম দেখাত আৰু ১৫ দিনৰ পিছত"],
    },
    prevention: {
      en: ["Sow resistant varieties (HD-3086, PBW-723)", "Avoid late sowing", "Watch in cool humid spells"],
      hi: ["प्रतिरोधी किस्में बोएँ (HD-3086, PBW-723)", "देर से बुवाई न करें", "ठंडे नम मौसम में सतर्क रहें"],
      as: ["প্ৰতিৰোধী জাত ৰোপণ কৰক", "পলম ৰোপণ এৰক", "শীতল আৰ্দ্ৰ বতৰত সাৱধান"],
    },
  },
  {
    id: "powdery-mildew",
    name: { en: "Powdery Mildew", hi: "चूर्णिल आसिता", as: "চূৰ্ণ ফাং" },
    affects: ["wheat", "tomato", "chilli"],
    symptoms: {
      en: "White powder coating on leaves and stems.",
      hi: "पत्तियों और तनों पर सफेद पाउडर जैसा।",
      as: "পাত আৰু কাণ্ডত বগা গুড়িৰ দৰে।",
    },
    severity: "caution",
    organic: {
      en: ["Spray baking soda 5g + soap 2ml in 1L water", "Milk 1:10 spray weekly"],
      hi: ["1 लीटर पानी में 5 ग्राम मीठा सोडा + 2 मिली साबुन", "साप्ताहिक दूध 1:10 छिड़काव"],
      as: ["১ লিটাৰ পানীত ৫ গ্ৰাম মিঠা চোডা + ২ মিলি চাবোন", "সাপ্তাহিকে গাখীৰ ১:১০"],
    },
    chemical: {
      en: ["Wettable sulphur 80% @ 2g/litre"],
      hi: ["वेटेबल सल्फर 80% @ 2 ग्राम/लीटर"],
      as: ["ৱেটেবল চালফাৰ ৮০% @ ২ গ্ৰাম/লিটাৰ"],
    },
    prevention: {
      en: ["Improve airflow with proper spacing", "Avoid water stress"],
      hi: ["पौधों के बीच जगह रखें", "पानी की कमी न होने दें"],
      as: ["গছৰ মাজত স্থান ৰাখক", "পানীৰ অভাৱ নহয়"],
    },
  },
  {
    id: "bacterial-wilt",
    name: { en: "Bacterial Wilt", hi: "जीवाणु म्लानि", as: "বেক্টেৰিয়েল ৱিল্ট" },
    affects: ["tomato", "brinjal", "chilli"],
    symptoms: {
      en: "Plant suddenly wilts even with moist soil, stem oozes white liquid when cut.",
      hi: "मिट्टी गीली होने पर भी पौधा अचानक मुरझा जाए, तना काटने पर सफेद रस निकले।",
      as: "মাটি তিতা থকা সত্ত্বেও গছ হঠাৎ মূৰ্ছা যায়, কাটিলে বগা ৰস ওলায়।",
    },
    severity: "urgent",
    organic: {
      en: ["Drench soil with Pseudomonas fluorescens @ 10g/litre", "Add bleaching powder 15kg/acre at land prep"],
      hi: ["मिट्टी में स्यूडोमोनास @ 10 ग्राम/लीटर", "खेती से पहले ब्लीचिंग पाउडर 15 किलो/एकड़"],
      as: ["মাটিত স্যুডোমনাছ @ ১০ গ্ৰাম/লিটাৰ", "মাটি প্ৰস্তুতিৰ আগতে ব্লিচিং পাউডাৰ ১৫ কিলো/একৰ"],
    },
    chemical: {
      en: ["No reliable cure once infected — focus on prevention", "Streptocycline 200 ppm soil drench, limited effect"],
      hi: ["संक्रमण के बाद इलाज मुश्किल — रोकथाम पर ध्यान दें", "स्ट्रेप्टोसाइक्लीन 200 ppm मिट्टी में डालें"],
      as: ["সংক্ৰমিত হ'লে নিৰাময় কঠিন — প্ৰতিৰোধত গুৰুত্ব", "ষ্ট্ৰেপ্ট'ছাইক্লিন ২০০ ppm মাটিত দিয়ক"],
    },
    prevention: {
      en: ["3-year crop rotation with cereals", "Plant resistant varieties (Arka Abha)", "Solarise the soil before sowing"],
      hi: ["3 साल फसल चक्र — अनाज लगाएँ", "प्रतिरोधी किस्में (अर्का आभा)", "बुवाई से पहले मिट्टी सूरज में पकाएँ"],
      as: ["৩ বছৰৰ ফচল চক্ৰ", "প্ৰতিৰোধী জাত", "ৰোপণৰ আগতে মাটি সূৰ্যৰ তাপত উত্তপ্ত কৰক"],
    },
  },
  {
    id: "fall-armyworm",
    name: { en: "Fall Armyworm", hi: "फॉल आर्मीवर्म", as: "ফল আৰ্মিৱৰ্ম" },
    affects: ["maize"],
    symptoms: {
      en: "Holes and ragged feeding on leaves, sawdust-like droppings in whorl.",
      hi: "पत्तियों पर छेद, बीच में बुरादे जैसा कूड़ा।",
      as: "পাতত ফুটা, মাজত গুড়িৰ দৰে মল।",
    },
    severity: "urgent",
    organic: {
      en: ["Apply sand + ash 9:1 in plant whorl", "Spray neem seed kernel extract 5%", "Set pheromone traps 5 per acre"],
      hi: ["बालू + राख 9:1 पौधे की चोटी में", "नीम बीज सत् 5% छिड़काव", "5 फेरोमोन ट्रैप प्रति एकड़"],
      as: ["বালি + ছাই ৯:১ গছৰ মাজত", "নিম বীজৰ নিৰ্যাস ৫% ছিটিয়াওক", "একৰত ৫টা ফেৰোমন ফান্দ"],
    },
    chemical: {
      en: ["Emamectin benzoate 5% SG @ 0.4g/litre", "Spinetoram 11.7% SC @ 0.5 ml/litre"],
      hi: ["इमामेक्टिन बेंजोएट 5% SG @ 0.4 ग्राम/लीटर", "स्पाइनेटोरम 11.7% SC @ 0.5 मिली/लीटर"],
      as: ["ইমামেকটিন বেঞ্জ'এট ৫% SG @ ০.৪ গ্ৰাম/লিটাৰ", "স্পাইনেট'ৰাম ১১.৭% SC @ ০.৫ মিলি/লিটাৰ"],
    },
    prevention: {
      en: ["Early planting ahead of pest peak", "Intercrop with pulses", "Scout fields weekly from 2-leaf stage"],
      hi: ["जल्दी बुवाई करें", "दलहन के साथ अंतर-फसल लें", "2-पत्ती से ही खेत देखें"],
      as: ["সোনকালে ৰোপণ", "ডাইলৰ লগত আন্তঃফচল", "২-পাত অৱস্থাৰ পৰাই পথাৰ চাওক"],
    },
  },
  {
    id: "aphid-attack",
    name: { en: "Aphids", hi: "माहू (एफिड)", as: "এফিড" },
    affects: ["mustard", "wheat", "cotton"],
    symptoms: {
      en: "Tiny green/black bugs on tender shoots, sticky leaves, ants nearby.",
      hi: "नर्म टहनियों पर हरे/काले छोटे कीड़े, चिपचिपी पत्तियाँ, चींटियाँ।",
      as: "কোমল ডালত সৰু সেউজীয়া/ক'লা পোক, আঠাময় পাত, পৰুৱা।",
    },
    severity: "caution",
    organic: {
      en: ["Spray neem oil 5ml/litre + soap", "Release ladybird beetles", "Strong water jet to wash off"],
      hi: ["नीम तेल 5 मिली/लीटर + साबुन", "लेडीबर्ड बीटल छोड़ें", "तेज पानी से धोएँ"],
      as: ["নিম তেল ৫ মিলি/লিটাৰ + চাবোন", "লেডিবাৰ্ড পোক এৰক", "জোৰ পানীৰে ধুৱক"],
    },
    chemical: {
      en: ["Imidacloprid 17.8% SL @ 0.3 ml/litre"],
      hi: ["इमिडाक्लोप्रिड 17.8% SL @ 0.3 मिली/लीटर"],
      as: ["ইমিডাক্লোপ্ৰিড ১৭.৮% SL @ ০.৩ মিলি/লিটাৰ"],
    },
    prevention: {
      en: ["Avoid excess nitrogen — soft growth attracts aphids", "Encourage natural predators"],
      hi: ["ज्यादा नाइट्रोजन न दें — कोमल पत्तियों पर माहू अधिक", "कुदरती शिकारी कीड़ों को बचाएँ"],
      as: ["অধিক নাইট্ৰজেন এৰক", "প্ৰাকৃতিক শিকাৰী পোক ৰক্ষা কৰক"],
    },
  },
  {
    id: "septoria-leaf-spot",
    name: { en: "Septoria Leaf Spot", hi: "सेप्टोरिया पत्ती धब्बा", as: "চেপ্টোৰিয়া পাতৰ দাগ" },
    affects: ["tomato"],
    symptoms: {
      en: "Many small round spots with grey centres and dark edges on lower leaves.",
      hi: "नीचे की पत्तियों पर छोटे गोल धब्बे, बीच में ग्रे, किनारा गहरा।",
      as: "তলৰ পাতত বহু সৰু গোল দাগ, মাজত ছাই, কাষ গাঢ়।",
    },
    severity: "caution",
    organic: { en: ["Bordeaux mix 1%", "Mulch to stop soil splash"], hi: ["बोर्डो मिश्रण 1%", "मिट्टी न उछले — पलवार बिछाएँ"], as: ["বৰ্ডো ১%", "মাটি নিচিটিকিবলৈ মালচ"] },
    chemical: { en: ["Chlorothalonil 75% WP @ 2 g/litre"], hi: ["क्लोरोथैलोनिल 75% WP @ 2 ग्राम/लीटर"], as: ["ক্ল'ৰ'থেলনিল ৭৫% WP @ ২ গ্ৰাম/লিটাৰ"] },
    prevention: { en: ["Stake plants for airflow", "Remove infected lower leaves"], hi: ["सहारा दें ताकि हवा चले", "नीचे की बीमार पत्तियाँ तोड़ें"], as: ["বতাহৰ বাবে গছ ৰখাই দিয়ক", "তলৰ আক্ৰান্ত পাত তোলক"] },
  },
];

export const DISEASE_INDEX = Object.fromEntries(DISEASES.map(d => [d.id, d]));

export function diseasesForCrop(cropId) {
  return DISEASES.filter(d => d.affects.includes(cropId));
}

export function getDisease(id) { return DISEASE_INDEX[id]; }
