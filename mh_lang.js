/**
 * Workers Mental Health Self-Check — 23-Language Localization Pack
 * Covers English (Default) + all 22 Eighth Schedule Official Languages of India.
 * Scales: GAD-7, PHQ-9, WHO-5 Well-Being Index, Kessler Psychological Distress Scale (K10).
 */
window.MH_LANGUAGES = [
  {
    "code": "en",
    "native": "English",
    "english": "Default",
    "rtl": false
  },
  {
    "code": "hi",
    "native": "हिन्दी",
    "english": "Hindi",
    "rtl": false
  },
  {
    "code": "as",
    "native": "অসমীয়া",
    "english": "Assamese",
    "rtl": false
  },
  {
    "code": "bn",
    "native": "বাংলা",
    "english": "Bengali",
    "rtl": false
  },
  {
    "code": "brx",
    "native": "बर'",
    "english": "Bodo",
    "rtl": false
  },
  {
    "code": "doi",
    "native": "डोगरी",
    "english": "Dogri",
    "rtl": false
  },
  {
    "code": "gu",
    "native": "ગુજરાતી",
    "english": "Gujarati",
    "rtl": false
  },
  {
    "code": "kn",
    "native": "ಕನ್ನಡ",
    "english": "Kannada",
    "rtl": false
  },
  {
    "code": "ks",
    "native": "कॉशुर / کٲشُر",
    "english": "Kashmiri",
    "rtl": true
  },
  {
    "code": "kok",
    "native": "कोंकणी",
    "english": "Konkani",
    "rtl": false
  },
  {
    "code": "mai",
    "native": "मैथिली",
    "english": "Maithili",
    "rtl": false
  },
  {
    "code": "ml",
    "native": "മലയാളം",
    "english": "Malayalam",
    "rtl": false
  },
  {
    "code": "mni",
    "native": "মৈতৈলোন্ / ꯃꯩꯇꯩꯂꯣꯟ",
    "english": "Manipuri",
    "rtl": false
  },
  {
    "code": "mr",
    "native": "मराठी",
    "english": "Marathi",
    "rtl": false
  },
  {
    "code": "ne",
    "native": "नेपाली",
    "english": "Nepali",
    "rtl": false
  },
  {
    "code": "or",
    "native": "ଓଡ଼ିଆ",
    "english": "Odia",
    "rtl": false
  },
  {
    "code": "pa",
    "native": "ਪੰਜਾਬੀ",
    "english": "Punjabi",
    "rtl": false
  },
  {
    "code": "sa",
    "native": "संस्कृतम्",
    "english": "Sanskrit",
    "rtl": false
  },
  {
    "code": "sat",
    "native": "ᱥᱟᱱᱛᱟᱲᱤ",
    "english": "Santali",
    "rtl": false
  },
  {
    "code": "sd",
    "native": "सिंधी / سنڌي",
    "english": "Sindhi",
    "rtl": true
  },
  {
    "code": "ta",
    "native": "தமிழ்",
    "english": "Tamil",
    "rtl": false
  },
  {
    "code": "te",
    "native": "తెలుగు",
    "english": "Telugu",
    "rtl": false
  },
  {
    "code": "ur",
    "native": "اردو",
    "english": "Urdu",
    "rtl": true
  }
];

window.MH_TRANSLATIONS = {
  "en": {
    "ui": {
      "govTop": "Government of India • Ministry of Health & Family Welfare",
      "langLabel": "Language",
      "dayLabel": "Day",
      "nightLabel": "Night",
      "headerTitle": "Department of Occupational Health",
      "headerSub": "AIIHPH, Kolkata • Ministry of Health and Family Welfare, Govt. of India",
      "backPortal": "Lab Portal",
      "backBanner": "Display Banner",
      "footerText": "<strong>AI OHS Innovation Lab</strong> — Workers Mental Health Self-Check Suite • Department of Occupational Health, AIIH&amp;PH, Kolkata (MoHFW) &amp; RLI, Kolkata (DGOSH, MoLE), Government of India",
      "crisisTitle": "In crisis or thinking of harming yourself?",
      "crisisDesc": "Free, confidential, 24×7 mental health support across India by Ministry of Health & Family Welfare.",
      "crisisCallBtn": "Get help now — Call Tele-MANAS 14416 (Free, 24×7)",
      "crisisWebBtn": "Visit Tele-MANAS Portal",
      "heroKicker": "Workers Mental Health & Well-Being • Confidential Self-Check",
      "heroTitle": "Workers Mental Health Self-Check",
      "heroSubtitle": "Take a gentle, confidential check-in on your anxiety, mood, daily well-being, and stress levels using four internationally validated screening tools.",
      "privacyBadge": "100% Private & Browser-Only — Your answers stay on your device",
      "snapshotTitle": "Your Wellness Check-In Snapshot",
      "completedLabel": "Completed",
      "notStartedLabel": "Ready to Start",
      "takeCheckBtn": "Start Self-Check",
      "retakeBtn": "Retake Check",
      "submitBtn": "Calculate My Result",
      "resetBtn": "Clear Answers",
      "printBtn": "Print / Save Summary",
      "answeredOf": "answered",
      "unansweredAlert": "Please answer all questions before viewing your result. Unanswered items have been highlighted.",
      "resultTitle": "Your Self-Check Summary",
      "scoreLabel": "Total Score",
      "severityLabel": "Screening Indication",
      "guidanceLabel": "Supportive Next Steps",
      "disclaimerTitle": "Important Screening Note",
      "disclaimerText": "These standardized self-check scales are educational screening aids, not a medical diagnosis. Please consult a qualified doctor, occupational health physician, or mental health counsellor for clinical evaluation.",
      "item9AlertTitle": "You are not alone — Immediate support is available",
      "item9AlertDesc": "You indicated thoughts of being better off dead or hurting yourself. Please reach out right now to a trained counsellor on Tele-MANAS 14416 (free, 24×7) or speak with a trusted person or doctor."
    },
    "gad7": {
      "name": "Anxiety Check (GAD-7)",
      "shortName": "GAD-7 Anxiety",
      "badge": "7 Questions • Last 2 Weeks",
      "desc": "Screens for generalized anxiety, restlessness, excessive worry, and tension at work or home.",
      "timeframe": "Over the last 2 weeks, how often have you been bothered by the following problems?",
      "options": [
        "Not at all (0)",
        "Several days (1)",
        "More than half the days (2)",
        "Nearly every day (3)"
      ],
      "questions": [
        "Feeling nervous, anxious, or on edge",
        "Not being able to stop or control worrying",
        "Worrying too much about different things",
        "Trouble relaxing",
        "Being so restless that it is hard to sit still",
        "Becoming easily annoyed or irritable",
        "Feeling afraid, as if something awful might happen"
      ],
      "bands": [
        {
          "label": "Minimal Anxiety (0–4)",
          "advice": "Your responses suggest minimal anxiety symptoms. Continue healthy sleep, short workplace breathing breaks, and social connection."
        },
        {
          "label": "Mild Anxiety (5–9)",
          "advice": "Mild anxiety signs are present. Practice paced breathing, limit excess caffeine, share workload concerns early, and monitor your symptoms."
        },
        {
          "label": "Moderate Anxiety (10–14)",
          "advice": "Moderate anxiety indicated. Consider speaking with an occupational health doctor or calling Tele-MANAS (14416) for free, confidential counselling."
        },
        {
          "label": "Severe Anxiety (15–21)",
          "advice": "Severe anxiety symptoms indicated. Please seek professional medical/mental health evaluation promptly or call Tele-MANAS 14416 (24×7)."
        }
      ]
    },
    "phq9": {
      "name": "Depression Check (PHQ-9)",
      "shortName": "PHQ-9 Depression",
      "badge": "9 Questions • Last 2 Weeks",
      "desc": "Screens for low mood, loss of interest, fatigue, sleep/appetite changes, and emotional heaviness.",
      "timeframe": "Over the last 2 weeks, how often have you been bothered by any of the following problems?",
      "options": [
        "Not at all (0)",
        "Several days (1)",
        "More than half the days (2)",
        "Nearly every day (3)"
      ],
      "questions": [
        "Little interest or pleasure in doing things",
        "Feeling down, depressed, or hopeless",
        "Trouble falling or staying asleep, or sleeping too much",
        "Feeling tired or having little energy",
        "Poor appetite or overeating",
        "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
        "Trouble concentrating on things, such as reading the newspaper or watching television",
        "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
        "Thoughts that you would be better off dead, or of hurting yourself in some way"
      ],
      "bands": [
        {
          "label": "Minimal or No Depression (0–4)",
          "advice": "Your responses suggest minimal depressive symptoms. Keep nurturing regular rest, balanced meals, and supportive relationships."
        },
        {
          "label": "Mild Depression (5–9)",
          "advice": "Mild depressive symptoms noted. Gentle daily activity, talking with trusted colleagues or family, and repeating this check in 2 weeks can help."
        },
        {
          "label": "Moderate Depression (10–14)",
          "advice": "Moderate depressive symptoms indicated. Consulting a healthcare professional or calling Tele-MANAS (14416) is recommended for structured support."
        },
        {
          "label": "Moderately Severe Depression (15–19)",
          "advice": "Moderately severe symptoms indicated. Please connect with a medical doctor or mental health specialist soon, or reach Tele-MANAS 14416."
        },
        {
          "label": "Severe Depression (20–27)",
          "advice": "Severe depressive symptoms indicated. Please seek prompt clinical care and call Tele-MANAS 14416 (free, 24×7) for immediate confidential guidance."
        }
      ]
    },
    "who5": {
      "name": "Well-Being Index (WHO-5)",
      "shortName": "WHO-5 Well-Being",
      "badge": "5 Questions • Last 2 Weeks",
      "desc": "Measures positive emotional vitality, calmness, energy, restorative rest, and daily engagement.",
      "timeframe": "Please indicate for each of the five statements how you have been feeling over the last two weeks.",
      "options": [
        "All of the time (5)",
        "Most of the time (4)",
        "More than half of the time (3)",
        "Less than half of the time (2)",
        "Some of the time (1)",
        "At no time (0)"
      ],
      "questions": [
        "I have felt cheerful and in good spirits",
        "I have felt calm and relaxed",
        "I have felt active and vigorous",
        "I woke up feeling fresh and rested",
        "My daily life has been filled with things that interest me"
      ],
      "bands": [
        {
          "label": "High Well-Being (70–100%)",
          "advice": "Your positive mental well-being is strong. Maintain the routines, rest, and workplace habits that sustain your vitality."
        },
        {
          "label": "Moderate Well-Being (51–69%)",
          "advice": "Moderate well-being. Protect time for rest, hydration, movement, and supportive conversations to keep your energy steady."
        },
        {
          "label": "Reduced Well-Being (29–50%)",
          "advice": "A WHO-5 score of 50% or below suggests reduced emotional well-being. Consider completing the PHQ-9 check and speaking with a healthcare provider or Tele-MANAS (14416)."
        },
        {
          "label": "Low Well-Being (0–28%)",
          "advice": "Your well-being score is low. Please consider reaching out to an occupational health doctor or calling Tele-MANAS 14416 (free, 24×7) for caring support."
        }
      ]
    },
    "k10": {
      "name": "Psychological Distress (K10)",
      "shortName": "K10 Distress Scale",
      "badge": "10 Questions • Last 30 Days",
      "desc": "Assesses overall non-specific psychological distress, exhaustion, nervousness, and sadness over the past month.",
      "timeframe": "During the last 30 days, about how often did you feel...",
      "options": [
        "None of the time (1)",
        "A little of the time (2)",
        "Some of the time (3)",
        "Most of the time (4)",
        "All of the time (5)"
      ],
      "questions": [
        "...tired out for no good reason?",
        "...nervous?",
        "...so nervous that nothing could calm you down?",
        "...hopeless?",
        "...restless or fidgety?",
        "...so restless you could not sit still?",
        "...depressed?",
        "...that everything was an effort?",
        "...so sad that nothing could cheer you up?",
        "...worthless?"
      ],
      "bands": [
        {
          "label": "Low Distress — Likely Well (10–19)",
          "advice": "Your K10 score indicates low psychological distress. Continue healthy stress-management and work-life balance practices."
        },
        {
          "label": "Mild Psychological Distress (20–24)",
          "advice": "Mild distress noted over the past month. Prioritize sleep, talk through work stressors, and take restorative breaks."
        },
        {
          "label": "Moderate Psychological Distress (25–29)",
          "advice": "Moderate distress indicated. Speaking with a doctor, workplace wellness officer, or Tele-MANAS (14416) is strongly encouraged."
        },
        {
          "label": "Severe Psychological Distress (30–50)",
          "advice": "Severe psychological distress indicated. Please seek professional mental health support promptly or call Tele-MANAS 14416 (free, 24×7)."
        }
      ]
    }
  },
  "hi": {
    "ui": {
      "govTop": "भारत सरकार • स्वास्थ्य एवं परिवार कल्याण मंत्रालय",
      "langLabel": "भाषा चुनें",
      "dayLabel": "दिन",
      "nightLabel": "रात",
      "headerTitle": "व्यावसायिक स्वास्थ्य विभाग",
      "headerSub": "एआईआईएचपीएच, कोलकाता • स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार",
      "backPortal": "लैब पोर्टल",
      "backBanner": "डिस्प्ले बैनर",
      "footerText": "<strong>AI OHS इनोवेशन लैब</strong> — श्रमिक मानसिक स्वास्थ्य स्व-जांच सूट • व्यावसायिक स्वास्थ्य विभाग, AIIH&amp;PH कोलकाता (MoHFW) एवं RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "क्या आप संकट में हैं या खुद को नुकसान पहुँचाने के बारे में सोच रहे हैं?",
      "crisisDesc": "स्वास्थ्य एवं परिवार कल्याण मंत्रालय द्वारा पूरे भारत में निःशुल्क, गोपनीय, 24×7 मानसिक स्वास्थ्य सहायता।",
      "crisisCallBtn": "अभी सहायता लें — Tele-MANAS 14416 पर कॉल करें (निःशुल्क, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टल पर जाएं",
      "heroKicker": "श्रमिक मानसिक स्वास्थ्य एवं कल्याण • गोपनीय स्व-जांच",
      "heroTitle": "श्रमिक मानसिक स्वास्थ्य स्व-जांच",
      "heroSubtitle": "चार अंतरराष्ट्रीय स्तर पर मान्य जांच उपकरणों की सहायता से अपनी चिंता, मनोदशा, दैनिक कल्याण और तनाव स्तर की गोपनीय जांच करें।",
      "privacyBadge": "100% निजी एवं केवल ब्राउज़र-आधारित — आपके उत्तर आपके डिवाइस पर ही रहते हैं",
      "snapshotTitle": "आपकी मानसिक स्वास्थ्य जांच स्थिति",
      "completedLabel": "पूर्ण",
      "notStartedLabel": "प्रारंभ करने हेतु तैयार",
      "takeCheckBtn": "स्व-जांच शुरू करें",
      "retakeBtn": "पुनः जांच करें",
      "submitBtn": "मेरा परिणाम देखें",
      "resetBtn": "उत्तर साफ़ करें",
      "printBtn": "प्रिंट / सारांश सहेजें",
      "answeredOf": "उत्तर दिए गए",
      "unansweredAlert": "कृपया परिणाम देखने से पहले सभी प्रश्नों के उत्तर दें। अनुत्तरित प्रश्न चिह्नित किए गए हैं।",
      "resultTitle": "आपका स्व-जांच सारांश",
      "scoreLabel": "कुल स्कोर",
      "severityLabel": "स्क्रीनिंग संकेत",
      "guidanceLabel": "सहायक अगले कदम",
      "disclaimerTitle": "महत्वपूर्ण स्क्रीनिंग सूचना",
      "disclaimerText": "ये मानकीकृत स्व-जांच पैमाने शैक्षिक स्क्रीनिंग सहायता हैं, न कि चिकित्सीय निदान। कृपया चिकित्सीय मूल्यांकन के लिए योग्य चिकित्सक या मानसिक स्वास्थ्य परामर्शदाता से परामर्श करें।",
      "item9AlertTitle": "आप अकेले नहीं हैं — तत्काल सहायता उपलब्ध है",
      "item9AlertDesc": "आपने ऐसे विचार व्यक्त किए हैं कि मर जाना बेहतर होगा या खुद को नुकसान पहुँचाना। कृपया अभी Tele-MANAS 14416 (निःशुल्क, 24×7) पर प्रशिक्षित परामर्शदाता से बात करें या किसी विश्वसनीय व्यक्ति या डॉक्टर से संपर्क करें।"
    },
    "gad7": {
      "name": "चिंता जांच (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 प्रश्न • पिछले 2 सप्ताह",
      "desc": "सामान्यीकृत चिंता, बेचैनी, अत्यधिक घबराहट और कार्यस्थल या घर के तनाव की जांच करता है।",
      "timeframe": "पिछले 2 सप्ताह में, आप निम्नलिखित समस्याओं से कितनी बार परेशान हुए हैं?",
      "options": [
        "बिल्कुल नहीं (0)",
        "कई दिन (1)",
        "आधे से अधिक दिन (2)",
        "लगभग हर दिन (3)"
      ],
      "questions": [
        "घबराहट, चिंता या बहुत अधिक तनाव महसूस करना",
        "चिंता को रोक न पाना या उस पर नियंत्रण न रख पाना",
        "विभिन्न बातों के बारे में बहुत अधिक चिंता करना",
        "आराम करने में कठिनाई होना",
        "इतना बेचैन रहना कि एक जगह चुप बैठना कठिन हो",
        "आसानी से झुंझला जाना या चिड़चिड़ा हो जाना",
        "डर महसूस करना, जैसे कुछ बहुत बुरा होने वाला हो"
      ],
      "bands": [
        {
          "label": "न्यूनतम चिंता (0–4)",
          "advice": "आपके उत्तर न्यूनतम चिंता के संकेत देते हैं। नियमित नींद, कार्यस्थल पर छोटे विश्राम और सामाजिक जुड़ाव बनाए रखें।"
        },
        {
          "label": "हल्की चिंता (5–9)",
          "advice": "हल्की चिंता के संकेत हैं। गहरी सांस लेने का अभ्यास करें, अत्यधिक कैफीन कम करें और कार्यभार की चिंता साझा करें।"
        },
        {
          "label": "मध्यम चिंता (10–14)",
          "advice": "मध्यम चिंता का संकेत है। व्यावसायिक स्वास्थ्य चिकित्सक से मिलें या निःशुल्क गोपनीय परामर्श हेतु Tele-MANAS (14416) पर कॉल करें।"
        },
        {
          "label": "गंभीर चिंता (15–21)",
          "advice": "गंभीर चिंता के लक्षण संकेतित हैं। कृपया शीघ्र चिकित्सीय/मानसिक स्वास्थ्य जांच कराएं या Tele-MANAS 14416 (24×7) पर कॉल करें।"
        }
      ]
    },
    "phq9": {
      "name": "अवसाद जांच (PHQ-9)",
      "shortName": "PHQ-9 अवसाद",
      "badge": "9 प्रश्न • पिछले 2 सप्ताह",
      "desc": "उदासी, रुचि की कमी, थकान, नींद/भूख में बदलाव और मानसिक भारीपन की जांच करता है।",
      "timeframe": "पिछले 2 सप्ताह में, आप निम्नलिखित समस्याओं से कितनी बार परेशान हुए हैं?",
      "options": [
        "बिल्कुल नहीं (0)",
        "कई दिन (1)",
        "आधे से अधिक दिन (2)",
        "लगभग हर दिन (3)"
      ],
      "questions": [
        "काम करने में बहुत कम रुचि या आनंद आना",
        "उदास, अवसादग्रस्त या निराश महसूस करना",
        "नींद आने या सोते रहने में कठिनाई, या बहुत अधिक सोना",
        "थकान महसूस करना या बहुत कम ऊर्जा होना",
        "भूख कम लगना या बहुत अधिक खाना",
        "अपने बारे में बुरा महसूस करना — या ऐसा लगना कि आप असफल हैं या आपने खुद को या परिवार को निराश किया है",
        "अखबार पढ़ने या टीवी देखने जैसी चीजों पर ध्यान केंद्रित करने में परेशानी",
        "इतना धीरे चलना या बोलना कि दूसरे लोगों ने ध्यान दिया हो? या इसके विपरीत — इतना बेचैन रहना कि आप सामान्य से बहुत अधिक घूमते-फिरते रहे हों",
        "ऐसे विचार आना कि मर जाना बेहतर होगा, या किसी तरह से खुद को नुकसान पहुँचाना"
      ],
      "bands": [
        {
          "label": "न्यूनतम या कोई अवसाद नहीं (0–4)",
          "advice": "आपके उत्तर न्यूनतम अवसाद के संकेत देते हैं। नियमित विश्राम, संतुलित आहार और सहयोगी संबंध बनाए रखें।"
        },
        {
          "label": "हल्का अवसाद (5–9)",
          "advice": "हल्के लक्षण संकेतित हैं। हल्का व्यायाम, विश्वसनीय मित्रों या परिवार से बातचीत और 2 सप्ताह बाद पुनः जांच लाभकारी हो सकती है।"
        },
        {
          "label": "मध्यम अवसाद (10–14)",
          "advice": "मध्यम अवसाद का संकेत है। स्वास्थ्य विशेषज्ञ से परामर्श लें या सहायता के लिए Tele-MANAS (14416) पर कॉल करें।"
        },
        {
          "label": "मध्यम-गंभीर अवसाद (15–19)",
          "advice": "मध्यम-गंभीर लक्षण संकेतित हैं। कृपया शीघ्र डॉक्टर या मानसिक स्वास्थ्य विशेषज्ञ से मिलें या Tele-MANAS 14416 पर संपर्क करें।"
        },
        {
          "label": "गंभीर अवसाद (20–27)",
          "advice": "गंभीर लक्षण संकेतित हैं। कृपया तुरंत चिकित्सीय सहायता लें और Tele-MANAS 14416 (निःशुल्क, 24×7) पर कॉल करें।"
        }
      ]
    },
    "who5": {
      "name": "कल्याण सूचकांक (WHO-5)",
      "shortName": "WHO-5 कल्याण",
      "badge": "5 प्रश्न • पिछले 2 सप्ताह",
      "desc": "सकारात्मक मानसिक ऊर्जा, शांति, स्फूर्ति, ताजगी भरी नींद और दैनिक रुचि को मापता है।",
      "timeframe": "कृपया बताएं कि पिछले दो सप्ताहों में आप इनमें से प्रत्येक कथन के अनुसार कैसा महसूस कर रहे थे।",
      "options": [
        "हर समय (5)",
        "अधिकांश समय (4)",
        "आधे से अधिक समय (3)",
        "आधे से कम समय (2)",
        "कुछ समय (1)",
        "कभी नहीं (0)"
      ],
      "questions": [
        "मैंने प्रसन्न और अच्छे मन से महसूस किया है",
        "मैंने शांत और तनावमुक्त महसूस किया है",
        "मैंने सक्रिय और ऊर्जावान महसूस किया है",
        "मैं जागने पर तरोताजा और विश्रामपूर्ण महसूस करता/करती हूँ",
        "मेरा दैनिक जीवन उन चीजों से भरा रहा है जो मुझे रुचिकर लगती हैं"
      ],
      "bands": [
        {
          "label": "उच्च कल्याण (70–100%)",
          "advice": "आपका सकारात्मक मानसिक कल्याण मजबूत है। अपनी स्वस्थ दिनचर्या, आराम और कार्यस्थल की अच्छी आदतों को जारी रखें।"
        },
        {
          "label": "मध्यम कल्याण (51–69%)",
          "advice": "मध्यम कल्याण स्तर। पर्याप्त नींद, पानी, हल्की गतिविधि और सहयोगी संवाद के लिए समय निकालें।"
        },
        {
          "label": "कम कल्याण (29–50%)",
          "advice": "50% या उससे कम WHO-5 स्कोर कम मानसिक कल्याण का संकेत है। PHQ-9 जांच करें और डॉक्टर या Tele-MANAS (14416) से बात करें।"
        },
        {
          "label": "निम्न कल्याण (0–28%)",
          "advice": "आपका कल्याण स्कोर कम है। कृपया व्यावसायिक स्वास्थ्य चिकित्सक से संपर्क करें या Tele-MANAS 14416 (निःशुल्क, 24×7) पर कॉल करें।"
        }
      ]
    },
    "k10": {
      "name": "मनोवैज्ञानिक संकट (K10)",
      "shortName": "K10 संकट पैमाना",
      "badge": "10 प्रश्न • पिछले 30 दिन",
      "desc": "पिछले एक महीने में थकावट, घबराहट, निराशा और मानसिक दबाव के समग्र स्तर का आकलन करता है।",
      "timeframe": "पिछले 30 दिनों के दौरान, आपने कितनी बार महसूस किया कि आप...",
      "options": [
        "कभी नहीं (1)",
        "थोड़े समय के लिए (2)",
        "कुछ समय के लिए (3)",
        "अधिकांश समय (4)",
        "हर समय (5)"
      ],
      "questions": [
        "...बिना किसी ठोस कारण के थके हुए थे?",
        "...घबराए हुए थे?",
        "...इतने घबराए हुए थे कि कोई भी चीज़ आपको शांत नहीं कर सकी?",
        "...निराश थे?",
        "...बेचैन या अस्थिर थे?",
        "...इतने बेचैन थे कि चुप बैठ नहीं सके?",
        "...उदास या अवसादग्रस्त थे?",
        "...ऐसा लगा कि हर काम में बहुत प्रयास लग रहा है?",
        "...इतने दुखी थे कि कोई भी चीज़ आपको खुश नहीं कर सकी?",
        "...स्वयं को बेकार या मूल्यहीन महसूस कर रहे थे?"
      ],
      "bands": [
        {
          "label": "कम संकट — संभवतः स्वस्थ (10–19)",
          "advice": "आपका K10 स्कोर कम मनोवैज्ञानिक संकट दर्शाता है। तनाव प्रबंधन और कार्य-जीवन संतुलन की अच्छी आदतें जारी रखें।"
        },
        {
          "label": "हल्का मनोवैज्ञानिक संकट (20–24)",
          "advice": "पिछले महीने हल्का संकट देखा गया। नींद को प्राथमिकता दें, कार्य तनाव साझा करें और नियमित विश्राम लें।"
        },
        {
          "label": "मध्यम मनोवैज्ञानिक संकट (25–29)",
          "advice": "मध्यम संकट संकेतित है। डॉक्टर, कार्यस्थल कल्याण अधिकारी या Tele-MANAS (14416) से बात करने की सलाह दी जाती है।"
        },
        {
          "label": "गंभीर मनोवैज्ञानिक संकट (30–50)",
          "advice": "गंभीर मनोवैज्ञानिक संकट संकेतित है। कृपया शीघ्र मानसिक स्वास्थ्य सहायता लें या Tele-MANAS 14416 (निःशुल्क, 24×7) पर कॉल करें।"
        }
      ]
    }
  },
  "mr": {
    "ui": {
      "govTop": "भारत सरकार • आरोग्य आणि कुटुंब कल्याण मंत्रालय",
      "langLabel": "भाषा",
      "dayLabel": "दिवस",
      "nightLabel": "रात्र",
      "headerTitle": "व्यावसायिक आरोग्य विभाग",
      "headerSub": "एआयआयएचपीएच, कोलकाता • आरोग्य आणि कुटुंब कल्याण मंत्रालय, भारत सरकार",
      "backPortal": "लॅब पोर्टल",
      "backBanner": "डिस्प्ले बॅनर",
      "footerText": "<strong>AI OHS इनोव्हेशन लॅब</strong> — कामगार मानसिक आरोग्य स्व-तपासणी संच • AIIH&amp;PH कोलकाता (MoHFW) आणि RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "तुम्ही संकटात आहात किंवा स्वतःला इजा करण्याचा विचार करत आहात का?",
      "crisisDesc": "आरोग्य आणि कुटुंब कल्याण मंत्रालयामार्फत संपूर्ण भारतात मोफत, गोपनीय, 24×7 मानसिक आरोग्य सहाय्य.",
      "crisisCallBtn": "आत्ताच मदत घ्या — Tele-MANAS 14416 वर कॉल करा (मोफत, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टलला भेट द्या",
      "heroKicker": "कामगार मानसिक आरोग्य व कल्याण • गोपनीय स्व-तपासणी",
      "heroTitle": "कामगार मानसिक आरोग्य स्व-तपासणी",
      "heroSubtitle": "चार आंतरराष्ट्रीय स्तरावर प्रमाणित साधनांच्या मदतीने चिंता, मनःस्थिती, दैनंदिन स्वास्थ्य आणि तणावाची गोपनीय तपासणी करा.",
      "privacyBadge": "100% खाजगी व केवळ ब्राउझरवर आधारित — तुमची उत्तरे तुमच्या डिव्हाइसवरच राहतात",
      "snapshotTitle": "तुमचा मानसिक आरोग्य तपासणी आढावा",
      "completedLabel": "पूर्ण झाले",
      "notStartedLabel": "सुरू करण्यास तयार",
      "takeCheckBtn": "स्व-तपासणी सुरू करा",
      "retakeBtn": "पुन्हा तपासा",
      "submitBtn": "माझा निकाल पहा",
      "resetBtn": "उत्तरे पुसा",
      "printBtn": "प्रिंट / सारांश जतन करा",
      "answeredOf": "उत्तरे दिली",
      "unansweredAlert": "निकाल पाहण्यापूर्वी कृपया सर्व प्रश्नांची उत्तरे द्या. अनुत्तरित प्रश्न ठळक केले आहेत.",
      "resultTitle": "तुमचा स्व-तपासणी सारांश",
      "scoreLabel": "एकूण गुण",
      "severityLabel": "तपासणी निष्कर्ष",
      "guidanceLabel": "सहाय्यक पुढील पावले",
      "disclaimerTitle": "महत्त्वाची सूचना",
      "disclaimerText": "ही प्रमाणित स्व-तपासणी साधने केवळ मार्गदर्शक तपासणीसाठी आहेत, वैद्यकीय निदान नाहीत. कृपया तज्ञ डॉक्टर किंवा समुपदेशकांचा सल्ला घ्या.",
      "item9AlertTitle": "तुम्ही एकटे नाही आहात — तात्काळ मदत उपलब्ध आहे",
      "item9AlertDesc": "तुम्ही स्वतःला इजा करण्याचे किंवा जगण्यापेक्षा मरण बरे असे विचार सूचित केले आहेत. कृपया लगेच Tele-MANAS 14416 (मोफत, 24×7) वर कॉल करा किंवा विश्वासू व्यक्ती अथवा डॉक्टरांशी बोला."
    },
    "gad7": {
      "name": "चिंता तपासणी (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 प्रश्न • मागील 2 आठवडे",
      "desc": "सामान्य चिंता, अस्वस्थता, जास्त काळजी आणि कामावरील तणावाची तपासणी करते.",
      "timeframe": "मागील 2 आठवड्यांत, खालील समस्यांमुळे तुम्हाला किती वेळा त्रास झाला?",
      "options": [
        "अजिबात नाही (0)",
        "काही दिवस (1)",
        "निम्म्याहून अधिक दिवस (2)",
        "जवळपास दररोज (3)"
      ],
      "questions": [
        "अस्वस्थ, चिंताग्रस्त किंवा तणावाखाली वाटणे",
        "काळजी करणे थांबवता न येणे किंवा त्यावर नियंत्रण न राहणे",
        "वेगवेगळ्या गोष्टींची खूप जास्त काळजी करणे",
        "विश्रांती घेण्यास त्रास होणे",
        "इतकी अस्वस्थता वाटणे की एका जागी शांत बसणे कठीण होणे",
        "लवकर चिडचिड होणे किंवा राग येणे",
        "काहीतरी वाईट घडेल की काय अशी भीती वाटणे"
      ],
      "bands": [
        {
          "label": "किमान चिंता (0–4)",
          "advice": "किमान चिंतेची लक्षणे दिसतात. चांगली झोप, कामादरम्यान छोटे विश्राम आणि सामाजिक संपर्क कायम ठेवा."
        },
        {
          "label": "सौम्य चिंता (5–9)",
          "advice": "सौम्य चिंता दिसून येते. दीर्घ श्वसन सराव करा, जास्त चहा/कॉफी कमी करा आणि कामाच्या ताणाबद्दल बोला."
        },
        {
          "label": "मध्यम चिंता (10–14)",
          "advice": "मध्यम चिंता आढळली आहे. डॉक्टरांचा सल्ला घ्या किंवा मोफत समुपदेशनासाठी Tele-MANAS (14416) वर कॉल करा."
        },
        {
          "label": "तीव्र चिंता (15–21)",
          "advice": "तीव्र चिंता सूचित होते. कृपया त्वरित वैद्यकीय/मानसिक आरोग्य सल्ला घ्या किंवा Tele-MANAS 14416 वर कॉल करा."
        }
      ]
    },
    "phq9": {
      "name": "नैराश्य तपासणी (PHQ-9)",
      "shortName": "PHQ-9 नैराश्य",
      "badge": "9 प्रश्न • मागील 2 आठवडे",
      "desc": "उदासीनता, कामात रस नसणे, थकवा, झोप व भुकेतील बदल तपासते.",
      "timeframe": "मागील 2 आठवड्यांत, खालीलपैकी कोणत्याही समस्यांमुळे तुम्हाला किती वेळा त्रास झाला?",
      "options": [
        "अजिबात नाही (0)",
        "काही दिवस (1)",
        "निम्म्याहून अधिक दिवस (2)",
        "जवळपास दररोज (3)"
      ],
      "questions": [
        "गोष्टी करण्यात कमी रस किंवा आनंद वाटणे",
        "उदास, नैराश्यग्रस्त किंवा हताश वाटणे",
        "झोप येण्यास किंवा टिकण्यास त्रास होणे, किंवा खूप जास्त झोप येणे",
        "थकवा जाणवणे किंवा अंगात ऊर्जा नसणे",
        "भूक न लागणे किंवा जास्त खाणे",
        "स्वतःबद्दल वाईट वाटणे — किंवा तुम्ही अपयशी आहात असे वाटणे",
        "वर्तमानपत्र वाचताना किंवा टीव्ही पाहताना लक्ष केंद्रित करण्यास त्रास होणे",
        "इतरांना जाणवेल इतके हळू चालणे किंवा बोलणे? किंवा नेहमीपेक्षा जास्त अस्वस्थ होऊन इकडे-तिकडे फिरणे",
        "जगण्यापेक्षा मरण बरे किंवा स्वतःला इजा करण्याचे विचार येणे"
      ],
      "bands": [
        {
          "label": "किमान किंवा नाही (0–4)",
          "advice": "किमान लक्षणे आहेत. नियमित विश्रांती, सकस आहार आणि आपुलकीचे नातेसंबंध जपा."
        },
        {
          "label": "सौम्य नैराश्य (5–9)",
          "advice": "सौम्य लक्षणे दिसतात. हलका व्यायाम, जवळच्या व्यक्तींशी संवाद आणि 2 आठवड्यांनी पुन्हा तपासणी उपयुक्त ठरेल."
        },
        {
          "label": "मध्यम नैराश्य (10–14)",
          "advice": "मध्यम लक्षणे आहेत. आरोग्य तज्ञांचा सल्ला घ्या किंवा Tele-MANAS (14416) वर संपर्क साधा."
        },
        {
          "label": "मध्यम-तीव्र नैराश्य (15–19)",
          "advice": "मध्यम-तीव्र लक्षणे आहेत. कृपया लवकरच डॉक्टर किंवा मानसोपचारतज्ज्ञांचा सल्ला घ्या किंवा Tele-MANAS 14416 वर कॉल करा."
        },
        {
          "label": "तीव्र नैराश्य (20–27)",
          "advice": "तीव्र लक्षणे आहेत. कृपया त्वरित वैद्यकीय मदत घ्या आणि Tele-MANAS 14416 (मोफत, 24×7) वर कॉल करा."
        }
      ]
    },
    "who5": {
      "name": "कल्याण निर्देशांक (WHO-5)",
      "shortName": "WHO-5 कल्याण",
      "badge": "5 प्रश्न • मागील 2 आठवडे",
      "desc": "सकारात्मक मानसिक ऊर्जा, शांतता, उत्साह, ताजेतवाने वाटणे आणि दैनंदिन आवड मोजते.",
      "timeframe": "मागील दोन आठवड्यांत तुम्हाला खालीलपैकी प्रत्येक विधानाप्रमाणे कसे वाटले ते निवडा.",
      "options": [
        "नेहमीच (5)",
        "बहुतेक वेळा (4)",
        "निम्म्याहून अधिक वेळा (3)",
        "निम्म्याहून कमी वेळा (2)",
        "कधीकधी (1)",
        "कधीच नाही (0)"
      ],
      "questions": [
        "मला आनंदी आणि उत्साही वाटले आहे",
        "मला शांत आणि तणावमुक्त वाटले आहे",
        "मला कार्यशील आणि ऊर्जावान वाटले आहे",
        "सकाळी उठल्यावर मला ताजेतवाने आणि विश्रांत वाटले",
        "माझे दैनंदिन जीवन मला आवडणाऱ्या गोष्टींनी भरलेले आहे"
      ],
      "bands": [
        {
          "label": "उच्च कल्याण (70–100%)",
          "advice": "तुमचे मानसिक कल्याण उत्तम आहे. तुमची आरोग्यदायी दिनचर्या कायम ठेवा."
        },
        {
          "label": "मध्यम कल्याण (51–69%)",
          "advice": "मध्यम कल्याण पातळी. विश्रांती, पाणी आणि मित्र-परिवाराशी संवादासाठी वेळ काढा."
        },
        {
          "label": "कमी झालेले कल्याण (29–50%)",
          "advice": "50% किंवा कमी गुण कमी झालेले कल्याण दर्शवतात. PHQ-9 तपासणी करा आणि Tele-MANAS (14416) शी बोला."
        },
        {
          "label": "अत्यल्प कल्याण (0–28%)",
          "advice": "तुमचे कल्याण गुण कमी आहेत. कृपया डॉक्टरांचा सल्ला घ्या किंवा Tele-MANAS 14416 (मोफत, 24×7) वर कॉल करा."
        }
      ]
    },
    "k10": {
      "name": "मानसिक ताणतणाव (K10)",
      "shortName": "K10 ताण मापन",
      "badge": "10 प्रश्न • मागील 30 दिवस",
      "desc": "मागील महिन्यातील थकवा, अस्वस्थता, निराशा आणि मानसिक ताणाची पातळी तपासते.",
      "timeframe": "मागील 30 दिवसांत, तुम्हाला किती वेळा असे वाटले की तुम्ही...",
      "options": [
        "कधीच नाही (1)",
        "थोड्या वेळासाठी (2)",
        "काही वेळा (3)",
        "बहुतेक वेळा (4)",
        "नेहमीच (5)"
      ],
      "questions": [
        "...कोणत्याही कारणाशिवाय खूप थकलेले होता?",
        "...चिंताग्रस्त किंवा घाबरलेले होता?",
        "...इतके अस्वस्थ होता की कशानेही शांत वाटत नव्हते?",
        "...निराश होता?",
        "...बेचैन किंवा अस्थिर होता?",
        "...इतके बेचैन होता की शांत बसू शकत नव्हता?",
        "...उदास होता?",
        "...प्रत्येक काम करण्यासाठी खूप कष्ट पडत आहेत असे वाटले?",
        "...इतके दुःखी होता की कशानेही आनंद वाटत नव्हता?",
        "...स्वतःला निरुपयोगी समजत होता?"
      ],
      "bands": [
        {
          "label": "कमी ताण — सर्वसामान्य (10–19)",
          "advice": "तुमचा ताण कमी आहे. कामाचा आणि वैयक्तिक आयुष्याचा समतोल असाच जपा."
        },
        {
          "label": "सौम्य मानसिक ताण (20–24)",
          "advice": "सौम्य ताण आढळला. झोपेला प्राधान्य द्या आणि कामादरम्यान थोडी विश्रांती घ्या."
        },
        {
          "label": "मध्यम मानसिक ताण (25–29)",
          "advice": "मध्यम ताण सूचित होतो. डॉक्टर किंवा Tele-MANAS (14416) कडून मार्गदर्शन घ्या."
        },
        {
          "label": "तीव्र मानसिक ताण (30–50)",
          "advice": "तीव्र ताण आढळला आहे. कृपया त्वरित तज्ञांची मदत घ्या किंवा Tele-MANAS 14416 वर कॉल करा."
        }
      ]
    }
  },
  "gu": {
    "ui": {
      "govTop": "ભારત સરકાર • આરોગ્ય અને પરિવાર કલ્યાણ મંત્રાલય",
      "langLabel": "ભાષા",
      "dayLabel": "દિવસ",
      "nightLabel": "રાત્રિ",
      "headerTitle": "વ્યવસાયિક આરોગ્ય વિભાગ",
      "headerSub": "AIIHPH, કોલકાતા • આરોગ્ય અને પરિવાર કલ્યાણ મંત્રાલય, ભારત સરકાર",
      "backPortal": "લેબ પોર્ટલ",
      "backBanner": "ડિસ્પ્લે બેનર",
      "footerText": "<strong>AI OHS ઇનોવેશન લેબ</strong> — કામદાર માનસિક સ્વાસ્થ્ય સ્વ-તપાસ સુઇટ • AIIH&amp;PH કોલકાતા (MoHFW) અને RLI કોલકાતા (DGOSH, MoLE), ભારત સરકાર",
      "crisisTitle": "શું તમે સંકટમાં છો અથવા પોતાને નુકસાન પહોંચાડવાનો વિચાર કરી રહ્યા છો?",
      "crisisDesc": "આરોગ્ય અને પરિવાર કલ્યાણ મંત્રાલય દ્વારા સમગ્ર ભારતમાં મફત, ગોપનીય, 24×7 માનસિક સ્વાસ્થ્ય સહાય.",
      "crisisCallBtn": "હમણાં જ મદદ લો — Tele-MANAS 14416 પર કૉલ કરો (મફત, 24×7)",
      "crisisWebBtn": "Tele-MANAS પોર્ટલની મુલાકાત લો",
      "heroKicker": "કામદાર માનસિક સ્વાસ્થ્ય અને કલ્યાણ • ગોપનીય સ્વ-તપાસ",
      "heroTitle": "કામદાર માનસિક સ્વાસ્થ્ય સ્વ-તપાસ",
      "heroSubtitle": "ચાર આંતરરાષ્ટ્રીય સ્તરે માન્ય સાધનો દ્વારા તમારી ચિંતા, મનોદશા, દૈનિક સુખાકારી અને તણાવની ગોપનીય તપાસ કરો.",
      "privacyBadge": "100% ખાનગી અને માત્ર બ્રાઉઝર આધારિત — તમારા જવાબો તમારા ઉપકરણ પર જ રહે છે",
      "snapshotTitle": "તમારી માનસિક સ્વાસ્થ્ય તપાસની સ્થિતિ",
      "completedLabel": "પૂર્ણ",
      "notStartedLabel": "શરૂ કરવા માટે તૈયાર",
      "takeCheckBtn": "સ્વ-તપાસ શરૂ કરો",
      "retakeBtn": "ફરીથી તપાસ કરો",
      "submitBtn": "મારું પરિણામ જુઓ",
      "resetBtn": "જવાબો સાફ કરો",
      "printBtn": "પ્રિન્ટ / સારાંશ સાચવો",
      "answeredOf": "જવાબ આપ્યા",
      "unansweredAlert": "પરિણામ જોવા પહેલાં કૃપા કરીને બધા પ્રશ્નોના જવાબ આપો.",
      "resultTitle": "તમારો સ્વ-તપાસ સારાંશ",
      "scoreLabel": "કુલ સ્કોર",
      "severityLabel": "તપાસ સંકેત",
      "guidanceLabel": "સહાયક આગળનાં પગલાં",
      "disclaimerTitle": "મહત્વપૂર્ણ સૂચના",
      "disclaimerText": "આ સ્વ-તપાસ સાધનો માત્ર પ્રાથમિક માર્ગદર્શન માટે છે, તબીબી નિદાન નથી. કૃપા કરીને યોગ્ય ડૉક્ટર અથવા કાઉન્સેલરની સલાહ લો.",
      "item9AlertTitle": "તમે એકલા નથી — તાત્કાલિક મદદ ઉપલબ્ધ છે",
      "item9AlertDesc": "તમે પોતાને નુકસાન પહોંચાડવાના વિચારો દર્શાવ્યા છે. કૃપા કરીને તરત જ Tele-MANAS 14416 (મફત, 24×7) પર કૉલ કરો અથવા વિશ્વાસુ વ્યક્તિ કે ડૉક્ટર સાથે વાત કરો."
    },
    "gad7": {
      "name": "ચિંતા તપાસ (GAD-7)",
      "shortName": "GAD-7 ચિંતા",
      "badge": "7 પ્રશ્નો • છેલ્લા 2 અઠવાડિયા",
      "desc": "સામાન્ય ચિંતા, બેચેની, વધુ પડતી ફિકર અને કામના તણાવની તપાસ કરે છે.",
      "timeframe": "છેલ્લા 2 અઠવાડિયામાં, નીચેની સમસ્યાઓથી તમને કેટલી વાર તકલીફ પડી છે?",
      "options": [
        "બિલકુલ નહીં (0)",
        "કેટલાક દિવસો (1)",
        "અડધાથી વધુ દિવસો (2)",
        "લગભગ દરરોજ (3)"
      ],
      "questions": [
        "ગભરામણ, ચિંતા કે અસ્વસ્થતા અનુભવવી",
        "ચિંતાને રોકી ન શકવું કે તેના પર કાબૂ ન રાખી શકવું",
        "જુદી જુદી બાબતો વિશે વધુ પડતી ચિંતા કરવી",
        "આરામ કરવામાં મુશ્કેલી પડવી",
        "એટલી બેચેની રહેવી કે એક જગ્યાએ શાંતિથી બેસવું મુશ્કેલ લાગે",
        "સરળતાથી ચિડાઈ જવું કે ગુસ્સે થઈ જવું",
        "કંઈક ખરાબ થશે તેવો ડર લાગવો"
      ],
      "bands": [
        {
          "label": "ન્યૂનતમ ચિંતા (0–4)",
          "advice": "ન્યૂનતમ ચિંતાના સંકેતો છે. નિયમિત ઊંઘ અને કામ દરમિયાન નાના વિરામ જાળવો."
        },
        {
          "label": "હળવી ચિંતા (5–9)",
          "advice": "હળવી ચિંતા જણાય છે. ઊંડા શ્વાસની કસરત કરો અને તણાવ અંગે વિશ્વાસુ વ્યક્તિ સાથે વાત કરો."
        },
        {
          "label": "મધ્યમ ચિંતા (10–14)",
          "advice": "મધ્યમ ચિંતા છે. ડૉક્ટરને મળો અથવા મફત સલાહ માટે Tele-MANAS (14416) પર કૉલ કરો."
        },
        {
          "label": "ગંભીર ચિંતા (15–21)",
          "advice": "ગંભીર ચિંતાના લક્ષણો છે. કૃપા કરીને ઝડપથી તબીબી મદદ લો અથવા Tele-MANAS 14416 પર કૉલ કરો."
        }
      ]
    },
    "phq9": {
      "name": "ઉદાસી/ડિપ્રેશન તપાસ (PHQ-9)",
      "shortName": "PHQ-9 ડિપ્રેશન",
      "badge": "9 પ્રશ્નો • છેલ્લા 2 અઠવાડિયા",
      "desc": "ઉદાસી, રસનો અભાવ, થાક, ઊંઘ કે ભૂખમાં ફેરફાર તપાસે છે.",
      "timeframe": "છેલ્લા 2 અઠવાડિયામાં, નીચેની કોઈપણ સમસ્યાઓથી તમને કેટલી વાર તકલીફ પડી છે?",
      "options": [
        "બિલકુલ નહીં (0)",
        "કેટલાક દિવસો (1)",
        "અડધાથી વધુ દિવસો (2)",
        "લગભગ દરરોજ (3)"
      ],
      "questions": [
        "કામ કરવામાં ઓછો રસ કે આનંદ આવવો",
        "ઉદાસ, નિરાશ કે હતાશ લાગવું",
        "ઊંઘ આવવામાં કે ટકી રહેવામાં મુશ્કેલી, અથવા વધુ પડતી ઊંઘ",
        "થાક લાગવો કે ઊર્જાનો અભાવ લાગવો",
        "ભૂખ ન લાગવી કે વધુ પડતું ખાવું",
        "પોતાના વિશે ખરાબ લાગવું — અથવા તમે નિષ્ફળ છો તેવું લાગવું",
        "છાપું વાંચવામાં કે ટીવી જોવામાં ધ્યાન કેન્દ્રિત કરવામાં મુશ્કેલી",
        "બીજાના ધ્યાનમાં આવે તેટલું ધીમે ચાલવું કે બોલવું? અથવા સામાન્ય કરતાં વધુ અસ્વસ્થ થઈને ફરવું",
        "મરી જવું વધુ સારું રહેશે કે પોતાને નુકસાન પહોંચાડવાના વિચાર આવવા"
      ],
      "bands": [
        {
          "label": "ન્યૂનતમ કે નહીં (0–4)",
          "advice": "ન્યૂનતમ લક્ષણો છે. સારો આરામ અને સંતુલિત આહાર જાળવી રાખો."
        },
        {
          "label": "હળવું ડિપ્રેશન (5–9)",
          "advice": "હળવા લક્ષણો છે. હળવી કસરત, પરિવાર સાથે સમય અને 2 અઠવાડિયામાં ફરી તપાસ ઉપયોગી થશે."
        },
        {
          "label": "મધ્યમ ડિપ્રેશન (10–14)",
          "advice": "મધ્યમ લક્ષણો છે. ડૉક્ટરની સલાહ લો અથવા Tele-MANAS (14416) પર કૉલ કરો."
        },
        {
          "label": "મધ્યમ-ગંભીર ડિપ્રેશન (15–19)",
          "advice": "મધ્યમ-ગંભીર લક્ષણો છે. કૃપા કરીને જલ્દી નિષ્ણાતની સલાહ લો અથવા Tele-MANAS 14416 નો સંપર્ક કરો."
        },
        {
          "label": "ગંભીર ડિપ્રેશન (20–27)",
          "advice": "ગંભીર લક્ષણો છે. કૃપા કરીને તાત્કાલિક તબીબી મદદ લો અને Tele-MANAS 14416 (મફત, 24×7) પર કૉલ કરો."
        }
      ]
    },
    "who5": {
      "name": "સુખાકારી સૂચકાંક (WHO-5)",
      "shortName": "WHO-5 સુખાકારી",
      "badge": "5 પ્રશ્નો • છેલ્લા 2 અઠવાડિયા",
      "desc": "સકારાત્મક માનસિક સ્ફૂર્તિ, શાંતિ, ઉત્સાહ અને તાજગી માપે છે.",
      "timeframe": "છેલ્લા બે અઠવાડિયામાં તમે નીચેના દરેક વિધાન મુજબ કેવું અનુભવ્યું છે તે જણાવો.",
      "options": [
        "હંમેશા (5)",
        "મોટાભાગના સમયે (4)",
        "અડધાથી વધુ સમયે (3)",
        "અડધાથી ઓછા સમયે (2)",
        "થોડા સમયે (1)",
        "ક્યારેય નહીં (0)"
      ],
      "questions": [
        "મેં ખુશ અને પ્રસન્ન અનુભવ્યું છે",
        "મેં શાંત અને તણાવમુક્ત અનુભવ્યું છે",
        "મેં સક્રિય અને ઊર્જાવાન અનુભવ્યું છે",
        "હું સવારે તાજગી અને આરામ સાથે જાગ્યો/જાગી છું",
        "મારું દૈનિક જીવન મને રસપ્રદ લાગતી બાબતોથી ભરેલું રહ્યું છે"
      ],
      "bands": [
        {
          "label": "ઉચ્ચ સુખાકારી (70–100%)",
          "advice": "તમારી માનસિક સુખાકારી મજબૂત છે. આ સ્વસ્થ દિનચર્યા જાળવી રાખો."
        },
        {
          "label": "મધ્યમ સુખાકારી (51–69%)",
          "advice": "મધ્યમ સુખાકારી છે. આરામ, પાણી અને પરિવાર સાથેના સંવાદ માટે સમય ફાળવો."
        },
        {
          "label": "ઘટેલી સુખાકારી (29–50%)",
          "advice": "50% કે ઓછો સ્કોર સુખાકારીમાં ઘટાડો દર્શાવે છે. PHQ-9 તપાસ કરો અને Tele-MANAS (14416) સાથે વાત કરો."
        },
        {
          "label": "ઓછી સુખાકારી (0–28%)",
          "advice": "તમારો સ્કોર ઓછો છે. કૃપા કરીને ડૉક્ટર અથવા Tele-MANAS 14416 (મફત, 24×7) નો સંપર્ક કરો."
        }
      ]
    },
    "k10": {
      "name": "માનસિક તાણ માપદંડ (K10)",
      "shortName": "K10 તાણ માપદંડ",
      "badge": "10 પ્રશ્નો • છેલ્લા 30 દિવસ",
      "desc": "છેલ્લા એક મહિનાનો થાક, ગભરામણ, નિરાશા અને માનસિક દબાણ તપાસે છે.",
      "timeframe": "છેલ્લા 30 દિવસો દરમિયાન, તમને કેટલી વાર લાગ્યું કે તમે...",
      "options": [
        "ક્યારેય નહીં (1)",
        "થોડો સમય (2)",
        "કેટલોક સમય (3)",
        "મોટાભાગનો સમય (4)",
        "હંમેશા (5)"
      ],
      "questions": [
        "...કોઈ યોગ્ય કારણ વગર થાકેલા હતા?",
        "...ગભરાયેલા હતા?",
        "...એટલા ગભરાયેલા હતા કે કંઈ પણ તમને શાંત કરી શકતું ન હતું?",
        "...નિરાશ હતા?",
        "...બેચેન કે અસ્થિર હતા?",
        "...એટલા બેચેન હતા કે શાંતિથી બેસી શકતા ન હતા?",
        "...ઉદાસ હતા?",
        "...દરેક કામમાં ઘણી મહેનત પડતી હોય તેવું લાગતું હતું?",
        "...એટલા દુઃખી હતા કે કોઈ વસ્તુ ખુશ કરી શકતી ન હતી?",
        "...પોતાને નકામા અનુભવતા હતા?"
      ],
      "bands": [
        {
          "label": "ઓછો તાણ — સ્વસ્થ (10–19)",
          "advice": "તમારો તાણ ઓછો છે. કામ અને જીવનનું સંતુલન જાળવી રાખો."
        },
        {
          "label": "હળવો માનસિક તાણ (20–24)",
          "advice": "હળવો તાણ છે. ઊંઘને પ્રાધાન્ય આપો અને કામ વચ્ચે વિરામ લો."
        },
        {
          "label": "મધ્યમ માનસિક તાણ (25–29)",
          "advice": "મધ્યમ તાણ છે. ડૉક્ટર અથવા Tele-MANAS (14416) ની સલાહ લેવી હિતાવહ છે."
        },
        {
          "label": "ગંભીર માનસિક તાણ (30–50)",
          "advice": "ગંભીર તાણ જણાય છે. કૃપા કરીને તાત્કાલિક મદદ લો અથવા Tele-MANAS 14416 પર કૉલ કરો."
        }
      ]
    }
  },
  "pa": {
    "ui": {
      "govTop": "ਭਾਰਤ ਸਰਕਾਰ • ਸਿਹਤ ਅਤੇ ਪਰਿਵਾਰ ਭਲਾਈ ਮੰਤਰਾਲਾ",
      "langLabel": "ਭਾਸ਼ਾ",
      "dayLabel": "ਦਿਨ",
      "nightLabel": "ਰਾਤ",
      "headerTitle": "ਪੇਸ਼ਾਵਰ ਸਿਹਤ ਵਿਭਾਗ",
      "headerSub": "AIIHPH, ਕੋਲਕਾਤਾ • ਸਿਹਤ ਅਤੇ ਪਰਿਵਾਰ ਭਲਾਈ ਮੰਤਰਾਲਾ, ਭਾਰਤ ਸਰਕਾਰ",
      "backPortal": "ਲੈਬ ਪੋਰਟਲ",
      "backBanner": "ਡਿਸਪਲੇ ਬੈਨਰ",
      "footerText": "<strong>AI OHS ਇਨੋਵੇਸ਼ਨ ਲੈਬ</strong> — ਕਾਮਿਆਂ ਦੀ ਮਾਨਸਿਕ ਸਿਹਤ ਸਵੈ-ਜਾਂਚ • AIIH&amp;PH ਕੋਲਕਾਤਾ (MoHFW) ਅਤੇ RLI ਕੋਲਕਾਤਾ (DGOSH, MoLE), ਭਾਰਤ ਸਰਕਾਰ",
      "crisisTitle": "ਕੀ ਤੁਸੀਂ ਸੰਕਟ ਵਿੱਚ ਹੋ ਜਾਂ ਆਪਣੇ ਆਪ ਨੂੰ ਨੁਕਸਾਨ ਪਹੁੰਚਾਉਣ ਬਾਰੇ ਸੋਚ ਰਹੇ ਹੋ?",
      "crisisDesc": "ਸਿਹਤ ਅਤੇ ਪਰਿਵਾਰ ਭਲਾਈ ਮੰਤਰਾਲੇ ਵੱਲੋਂ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਮੁਫ਼ਤ, ਗੁਪਤ, 24×7 ਮਾਨਸਿਕ ਸਿਹਤ ਸਹਾਇਤਾ।",
      "crisisCallBtn": "ਹੁਣੇ ਮਦਦ ਲਓ — Tele-MANAS 14416 'ਤੇ ਕਾਲ ਕਰੋ (ਮੁਫ਼ਤ, 24×7)",
      "crisisWebBtn": "Tele-MANAS ਪੋਰਟਲ 'ਤੇ ਜਾਓ",
      "heroKicker": "ਕਾਮਿਆਂ ਦੀ ਮਾਨਸਿਕ ਸਿਹਤ ਅਤੇ ਭਲਾਈ • ਗੁਪਤ ਸਵੈ-ਜਾਂਚ",
      "heroTitle": "ਕਾਮਿਆਂ ਦੀ ਮਾਨਸਿਕ ਸਿਹਤ ਸਵੈ-ਜਾਂਚ",
      "heroSubtitle": "ਚਾਰ ਪ੍ਰਮਾਣਿਤ ਜਾਂਚ ਸਾਧਨਾਂ ਰਾਹੀਂ ਆਪਣੀ ਚਿੰਤਾ, ਮਨੋਦਸ਼ਾ, ਰੋਜ਼ਾਨਾ ਭਲਾਈ ਅਤੇ ਤਣਾਅ ਦੀ ਗੁਪਤ ਜਾਂਚ ਕਰੋ।",
      "privacyBadge": "100% ਨਿੱਜੀ — ਤੁਹਾਡੇ ਜਵਾਬ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਡਿਵਾਈਸ 'ਤੇ ਰਹਿੰਦੇ ਹਨ",
      "snapshotTitle": "ਤੁਹਾਡੀ ਮਾਨਸਿਕ ਸਿਹਤ ਜਾਂਚ ਸਥਿਤੀ",
      "completedLabel": "ਪੂਰਾ ਹੋਇਆ",
      "notStartedLabel": "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਤਿਆਰ",
      "takeCheckBtn": "ਸਵੈ-ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ",
      "retakeBtn": "ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ",
      "submitBtn": "ਮੇਰਾ ਨਤੀਜਾ ਦੇਖੋ",
      "resetBtn": "ਜਵਾਬ ਸਾਫ਼ ਕਰੋ",
      "printBtn": "ਪ੍ਰਿੰਟ / ਸਾਰ ਸੰਭਾਲੋ",
      "answeredOf": "ਜਵਾਬ ਦਿੱਤੇ",
      "unansweredAlert": "ਨਤੀਜਾ ਦੇਖਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ।",
      "resultTitle": "ਤੁਹਾਡਾ ਸਵੈ-ਜਾਂਚ ਸਾਰ",
      "scoreLabel": "ਕੁੱਲ ਸਕੋਰ",
      "severityLabel": "ਜਾਂਚ ਸੰਕੇਤ",
      "guidanceLabel": "ਅਗਲੇ ਸਹਾਇਕ ਕਦਮ",
      "disclaimerTitle": "ਮਹੱਤਵਪੂਰਨ ਸੂਚਨਾ",
      "disclaimerText": "ਇਹ ਸਵੈ-ਜਾਂਚ ਸਿਰਫ਼ ਜਾਗਰੂਕਤਾ ਅਤੇ ਮੁੱਢਲੀ ਜਾਂਚ ਲਈ ਹੈ, ਡਾਕਟਰੀ ਤਸ਼ਖੀਸ ਨਹੀਂ। ਕਿਰਪਾ ਕਰਕੇ ਯੋਗ ਡਾਕਟਰ ਜਾਂ ਕਾਉਂਸਲਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।",
      "item9AlertTitle": "ਤੁਸੀਂ ਇਕੱਲੇ ਨਹੀਂ ਹੋ — ਤੁਰੰਤ ਮਦਦ ਉਪਲਬਧ ਹੈ",
      "item9AlertDesc": "ਤੁਸੀਂ ਆਪਣੇ ਆਪ ਨੂੰ ਨੁਕਸਾਨ ਪਹੁੰਚਾਉਣ ਦੇ ਵਿਚਾਰ ਦਰਸਾਏ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ Tele-MANAS 14416 (ਮੁਫ਼ਤ, 24×7) 'ਤੇ ਕਾਲ ਕਰੋ ਜਾਂ ਕਿਸੇ ਭਰੋਸੇਮੰਦ ਵਿਅਕਤੀ ਜਾਂ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰੋ।"
    },
    "gad7": {
      "name": "ਚਿੰਤਾ ਜਾਂਚ (GAD-7)",
      "shortName": "GAD-7 ਚਿੰਤਾ",
      "badge": "7 ਸਵਾਲ • ਪਿਛਲੇ 2 ਹਫ਼ਤੇ",
      "desc": "ਆਮ ਚਿੰਤਾ, ਬੇਚੈਨੀ, ਜ਼ਿਆਦਾ ਫ਼ਿਕਰ ਅਤੇ ਕੰਮ ਦੇ ਤਣਾਅ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।",
      "timeframe": "ਪਿਛਲੇ 2 ਹਫ਼ਤਿਆਂ ਵਿੱਚ, ਤੁਸੀਂ ਹੇਠ ਲਿਖੀਆਂ ਸਮੱਸਿਆਵਾਂ ਤੋਂ ਕਿੰਨੀ ਵਾਰ ਪਰੇਸ਼ਾਨ ਹੋਏ ਹੋ?",
      "options": [
        "ਬਿਲਕੁਲ ਨਹੀਂ (0)",
        "ਕਈ ਦਿਨ (1)",
        "ਅੱਧੇ ਤੋਂ ਵੱਧ ਦਿਨ (2)",
        "ਲਗਭਗ ਹਰ ਰੋਜ਼ (3)"
      ],
      "questions": [
        "ਘਬਰਾਹਟ, ਚਿੰਤਾ ਜਾਂ ਤਣਾਅ ਮਹਿਸੂਸ ਕਰਨਾ",
        "ਚਿੰਤਾ ਨੂੰ ਰੋਕ ਨਾ ਸਕਣਾ ਜਾਂ ਕਾਬੂ ਨਾ ਰੱਖ ਸਕਣਾ",
        "ਵੱਖ-ਵੱਖ ਗੱਲਾਂ ਬਾਰੇ ਬਹੁਤ ਜ਼ਿਆਦਾ ਚਿੰਤਾ ਕਰਨਾ",
        "ਆਰਾਮ ਕਰਨ ਵਿੱਚ ਮੁਸ਼ਕਲ ਆਉਣਾ",
        "ਇੰਨੀ ਬੇਚੈਨੀ ਹੋਣਾ ਕਿ ਟਿਕ ਕੇ ਬੈਠਣਾ ਔਖਾ ਲੱਗੇ",
        "ਆਸਾਨੀ ਨਾਲ ਚਿੜਚਿੜਾ ਹੋ ਜਾਣਾ ਜਾਂ ਗੁੱਸਾ ਆਉਣਾ",
        "ਡਰ ਲੱਗਣਾ ਜਿਵੇਂ ਕੁਝ ਮਾੜਾ ਹੋਣ ਵਾਲਾ ਹੋਵੇ"
      ],
      "bands": [
        {
          "label": "ਘੱਟੋ-ਘੱਟ ਚਿੰਤਾ (0–4)",
          "advice": "ਚਿੰਤਾ ਦੇ ਲੱਛਣ ਬਹੁਤ ਘੱਟ ਹਨ। ਚੰਗੀ ਨੀਂਦ ਅਤੇ ਕੰਮ ਦੌਰਾਨ ਛੋਟੇ ਬ੍ਰੇਕ ਜਾਰੀ ਰੱਖੋ।"
        },
        {
          "label": "ਹਲਕੀ ਚਿੰਤਾ (5–9)",
          "advice": "ਹਲਕੀ ਚਿੰਤਾ ਹੈ। ਡੂੰਘੇ ਸਾਹ ਲੈਣ ਦਾ ਅਭਿਆਸ ਕਰੋ ਅਤੇ ਆਪਣੀਆਂ ਚਿੰਤਾਵਾਂ ਸਾਂਝੀਆਂ ਕਰੋ।"
        },
        {
          "label": "ਦਰਮਿਆਨੀ ਚਿੰਤਾ (10–14)",
          "advice": "ਦਰਮਿਆਨੀ ਚਿੰਤਾ ਹੈ। ਡਾਕਟਰ ਨੂੰ ਮਿਲੋ ਜਾਂ Tele-MANAS (14416) 'ਤੇ ਮੁਫ਼ਤ ਸਲਾਹ ਲਓ।"
        },
        {
          "label": "ਗੰਭੀਰ ਚਿੰਤਾ (15–21)",
          "advice": "ਗੰਭੀਰ ਚਿੰਤਾ ਦੇ ਸੰਕੇਤ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਾਕਟਰੀ ਮਦਦ ਲਓ ਜਾਂ Tele-MANAS 14416 'ਤੇ ਕਾਲ ਕਰੋ।"
        }
      ]
    },
    "phq9": {
      "name": "ਉਦਾਸੀ/ਡਿਪਰੈਸ਼ਨ ਜਾਂਚ (PHQ-9)",
      "shortName": "PHQ-9 ਡਿਪਰੈਸ਼ਨ",
      "badge": "9 ਸਵਾਲ • ਪਿਛਲੇ 2 ਹਫ਼ਤੇ",
      "desc": "ਉਦਾਸੀ, ਦਿਲਚਸਪੀ ਦੀ ਕਮੀ, ਥਕਾਵਟ, ਨੀਂਦ ਅਤੇ ਭੁੱਖ ਵਿੱਚ ਬਦਲਾਅ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।",
      "timeframe": "ਪਿਛਲੇ 2 ਹਫ਼ਤਿਆਂ ਵਿੱਚ, ਤੁਸੀਂ ਹੇਠ ਲਿਖੀਆਂ ਸਮੱਸਿਆਵਾਂ ਤੋਂ ਕਿੰਨੀ ਵਾਰ ਪਰੇਸ਼ਾਨ ਹੋਏ ਹੋ?",
      "options": [
        "ਬਿਲਕੁਲ ਨਹੀਂ (0)",
        "ਕਈ ਦਿਨ (1)",
        "ਅੱਧੇ ਤੋਂ ਵੱਧ ਦਿਨ (2)",
        "ਲਗਭਗ ਹਰ ਰੋਜ਼ (3)"
      ],
      "questions": [
        "ਕੰਮਾਂ ਵਿੱਚ ਘੱਟ ਦਿਲਚਸਪੀ ਜਾਂ ਖੁਸ਼ੀ ਮਹਿਸੂਸ ਕਰਨਾ",
        "ਉਦਾਸ, ਨਿਰਾਸ਼ ਜਾਂ ਹਤਾਸ਼ ਮਹਿਸੂਸ ਕਰਨਾ",
        "ਨੀਂਦ ਆਉਣ ਵਿੱਚ ਮੁਸ਼ਕਲ ਜਾਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਸੌਣਾ",
        "ਥਕਾਵਟ ਜਾਂ ਊਰਜਾ ਦੀ ਕਮੀ ਮਹਿਸੂਸ ਕਰਨਾ",
        "ਭੁੱਖ ਘੱਟ ਲੱਗਣਾ ਜਾਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਖਾਣਾ",
        "ਆਪਣੇ ਬਾਰੇ ਮਾੜਾ ਮਹਿਸੂਸ ਕਰਨਾ — ਜਾਂ ਲੱਗਣਾ ਕਿ ਤੁਸੀਂ ਅਸਫਲ ਹੋ",
        "ਅਖ਼ਬਾਰ ਪੜ੍ਹਨ ਜਾਂ ਟੀਵੀ ਦੇਖਣ ਵਿੱਚ ਧਿਆਨ ਲਗਾਉਣ ਵਿੱਚ ਮੁਸ਼ਕਲ",
        "ਇੰਨਾ ਹੌਲੀ ਚੱਲਣਾ/ਬੋਲਣਾ ਕਿ ਲੋਕਾਂ ਨੇ ਧਿਆਨ ਦਿੱਤਾ ਹੋਵੇ? ਜਾਂ ਬਹੁਤ ਬੇਚੈਨ ਹੋ ਕੇ ਘੁੰਮਣਾ",
        "ਇਹ ਵਿਚਾਰ ਆਉਣਾ ਕਿ ਮਰ ਜਾਣਾ ਬਿਹਤਰ ਹੈ ਜਾਂ ਆਪਣੇ ਆਪ ਨੂੰ ਨੁਕਸਾਨ ਪਹੁੰਚਾਉਣਾ"
      ],
      "bands": [
        {
          "label": "ਘੱਟੋ-ਘੱਟ ਜਾਂ ਕੋਈ ਨਹੀਂ (0–4)",
          "advice": "ਲੱਛਣ ਬਹੁਤ ਘੱਟ ਹਨ। ਨਿਯਮਿਤ ਆਰਾਮ ਅਤੇ ਸੰਤੁਲਿਤ ਭੋਜਨ ਜਾਰੀ ਰੱਖੋ।"
        },
        {
          "label": "ਹਲਕੀ ਉਦਾਸੀ (5–9)",
          "advice": "ਹਲਕੇ ਲੱਛਣ ਹਨ। ਰੋਜ਼ਾਨਾ ਸੈਰ, ਪਰਿਵਾਰ ਨਾਲ ਗੱਲਬਾਤ ਅਤੇ 2 ਹਫ਼ਤਿਆਂ ਬਾਅਦ ਮੁੜ ਜਾਂਚ ਕਰੋ।"
        },
        {
          "label": "ਦਰਮਿਆਨੀ ਉਦਾਸੀ (10–14)",
          "advice": "ਦਰਮਿਆਨੇ ਲੱਛਣ ਹਨ। ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ ਜਾਂ Tele-MANAS (14416) 'ਤੇ ਕਾਲ ਕਰੋ।"
        },
        {
          "label": "ਦਰਮਿਆਨੀ-ਗੰਭੀਰ ਉਦਾਸੀ (15–19)",
          "advice": "ਦਰਮਿਆਨੇ-ਗੰਭੀਰ ਲੱਛਣ ਹਨ। ਜਲਦੀ ਹੀ ਮਾਨਸਿਕ ਸਿਹਤ ਮਾਹਿਰ ਜਾਂ Tele-MANAS 14416 ਨਾਲ ਸੰਪਰਕ ਕਰੋ।"
        },
        {
          "label": "ਗੰਭੀਰ ਉਦਾਸੀ (20–27)",
          "advice": "ਗੰਭੀਰ ਲੱਛਣ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਡਾਕਟਰੀ ਮਦਦ ਲਓ ਅਤੇ Tele-MANAS 14416 'ਤੇ ਕਾਲ ਕਰੋ।"
        }
      ]
    },
    "who5": {
      "name": "ਭਲਾਈ ਸੂਚਕਾਂਕ (WHO-5)",
      "shortName": "WHO-5 ਭਲਾਈ",
      "badge": "5 ਸਵਾਲ • ਪਿਛਲੇ 2 ਹਫ਼ਤੇ",
      "desc": "ਸਕਾਰਾਤਮਕ ਊਰਜਾ, ਸ਼ਾਂਤੀ, ਚੁਸਤੀ, ਤਾਜ਼ਗੀ ਭਰੀ ਨੀਂਦ ਅਤੇ ਰੋਜ਼ਾਨਾ ਖੁਸ਼ੀ ਨੂੰ ਮਾਪਦਾ ਹੈ।",
      "timeframe": "ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿ ਪਿਛਲੇ ਦੋ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਤੁਸੀਂ ਹੇਠ ਲਿਖੇ ਅਨੁਸਾਰ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕੀਤਾ ਹੈ।",
      "options": [
        "ਹਰ ਸਮੇਂ (5)",
        "ਜ਼ਿਆਦਾਤਰ ਸਮੇਂ (4)",
        "ਅੱਧੇ ਤੋਂ ਵੱਧ ਸਮੇਂ (3)",
        "ਅੱਧੇ ਤੋਂ ਘੱਟ ਸਮੇਂ (2)",
        "ਕੁਝ ਸਮੇਂ (1)",
        "ਕਦੇ ਨਹੀਂ (0)"
      ],
      "questions": [
        "ਮੈਂ ਖੁਸ਼ ਅਤੇ ਚੰਗੇ ਮੂਡ ਵਿੱਚ ਮਹਿਸੂਸ ਕੀਤਾ ਹੈ",
        "ਮੈਂ ਸ਼ਾਂਤ ਅਤੇ ਤਣਾਅ-ਮੁਕਤ ਮਹਿਸੂਸ ਕੀਤਾ ਹੈ",
        "ਮੈਂ ਸਰਗਰਮ ਅਤੇ ਊਰਜਾਵਾਨ ਮਹਿਸੂਸ ਕੀਤਾ ਹੈ",
        "ਮੈਂ ਸਵੇਰੇ ਤਾਜ਼ਾ ਅਤੇ ਆਰਾਮਦਾਇਕ ਉੱਠਿਆ/ਉੱਠੀ ਹਾਂ",
        "ਮੇਰਾ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਮੇਰੀ ਦਿਲਚਸਪੀ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ ਨਾਲ ਭਰਿਆ ਰਿਹਾ ਹੈ"
      ],
      "bands": [
        {
          "label": "ਉੱਚ ਭਲਾਈ (70–100%)",
          "advice": "ਤੁਹਾਡੀ ਮਾਨਸਿਕ ਭਲਾਈ ਮਜ਼ਬੂਤ ਹੈ। ਇਹ ਚੰਗੀਆਂ ਆਦਤਾਂ ਜਾਰੀ ਰੱਖੋ।"
        },
        {
          "label": "ਦਰਮਿਆਨੀ ਭਲਾਈ (51–69%)",
          "advice": "ਦਰਮਿਆਨੀ ਭਲਾਈ। ਆਰਾਮ, ਪਾਣੀ ਅਤੇ ਸਹਿਯੋਗੀ ਗੱਲਬਾਤ ਲਈ ਸਮਾਂ ਕੱਢੋ।"
        },
        {
          "label": "ਘਟੀ ਹੋਈ ਭਲਾਈ (29–50%)",
          "advice": "50% ਜਾਂ ਘੱਟ ਸਕੋਰ ਘਟੀ ਹੋਈ ਭਲਾਈ ਦਰਸਾਉਂਦਾ ਹੈ। PHQ-9 ਜਾਂਚ ਕਰੋ ਅਤੇ Tele-MANAS (14416) ਨਾਲ ਗੱਲ ਕਰੋ।"
        },
        {
          "label": "ਘੱਟ ਭਲਾਈ (0–28%)",
          "advice": "ਸਕੋਰ ਘੱਟ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਡਾਕਟਰ ਜਾਂ Tele-MANAS 14416 (ਮੁਫ਼ਤ, 24×7) 'ਤੇ ਸੰਪਰਕ ਕਰੋ।"
        }
      ]
    },
    "k10": {
      "name": "ਮਾਨਸਿਕ ਤਣਾਅ (K10)",
      "shortName": "K10 ਤਣਾਅ",
      "badge": "10 ਸਵਾਲ • ਪਿਛਲੇ 30 ਦਿਨ",
      "desc": "ਪਿਛਲੇ ਮਹੀਨੇ ਦੀ ਥਕਾਵਟ, ਘਬਰਾਹਟ, ਨਿਰਾਸ਼ਾ ਅਤੇ ਮਾਨਸਿਕ ਦਬਾਅ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।",
      "timeframe": "ਪਿਛਲੇ 30 ਦਿਨਾਂ ਦੌਰਾਨ, ਤੁਸੀਂ ਕਿੰਨੀ ਵਾਰ ਮਹਿਸੂਸ ਕੀਤਾ ਕਿ ਤੁਸੀਂ...",
      "options": [
        "ਕਦੇ ਨਹੀਂ (1)",
        "ਥੋੜ੍ਹਾ ਸਮਾਂ (2)",
        "ਕੁਝ ਸਮਾਂ (3)",
        "ਜ਼ਿਆਦਾਤਰ ਸਮਾਂ (4)",
        "ਹਰ ਸਮੇਂ (5)"
      ],
      "questions": [
        "...ਬਿਨਾਂ ਕਿਸੇ ਕਾਰਨ ਥੱਕੇ ਹੋਏ ਸੀ?",
        "...ਘਬਰਾਏ ਹੋਏ ਸੀ?",
        "...ਇੰਨੇ ਘਬਰਾਏ ਹੋਏ ਸੀ ਕਿ ਕੁਝ ਵੀ ਸ਼ਾਂਤ ਨਹੀਂ ਕਰ ਸਕਿਆ?",
        "...ਨਿਰਾਸ਼ ਸੀ?",
        "...ਬੇਚੈਨ ਜਾਂ ਅਸਥਿਰ ਸੀ?",
        "...ਇੰਨੇ ਬੇਚੈਨ ਸੀ ਕਿ ਟਿਕ ਕੇ ਬੈਠ ਨਹੀਂ ਸਕੇ?",
        "...ਉਦਾਸ ਸੀ?",
        "...ਹਰ ਕੰਮ ਬਹੁਤ ਔਖਾ ਲੱਗ ਰਿਹਾ ਸੀ?",
        "...ਇੰਨੇ ਦੁਖੀ ਸੀ ਕਿ ਕੁਝ ਵੀ ਖੁਸ਼ ਨਹੀਂ ਕਰ ਸਕਿਆ?",
        "...ਆਪਣੇ ਆਪ ਨੂੰ ਬੇਕਾਰ ਸਮਝ ਰਹੇ ਸੀ?"
      ],
      "bands": [
        {
          "label": "ਘੱਟ ਤਣਾਅ — ਠੀਕ (10–19)",
          "advice": "ਤੁਹਾਡਾ ਮਾਨਸਿਕ ਤਣਾਅ ਘੱਟ ਹੈ। ਕੰਮ ਅਤੇ ਜੀਵਨ ਦਾ ਸੰਤੁਲਨ ਬਣਾਈ ਰੱਖੋ।"
        },
        {
          "label": "ਹਲਕਾ ਮਾਨਸਿਕ ਤਣਾਅ (20–24)",
          "advice": "ਹਲਕਾ ਤਣਾਅ ਹੈ। ਨੀਂਦ ਪੂਰੀ ਕਰੋ ਅਤੇ ਕੰਮ ਦੌਰਾਨ ਆਰਾਮ ਲਓ।"
        },
        {
          "label": "ਦਰਮਿਆਨਾ ਮਾਨਸਿਕ ਤਣਾਅ (25–29)",
          "advice": "ਦਰਮਿਆਨਾ ਤਣਾਅ ਹੈ। ਡਾਕਟਰ ਜਾਂ Tele-MANAS (14416) ਨਾਲ ਗੱਲ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।"
        },
        {
          "label": "ਗੰਭੀਰ ਮਾਨਸਿਕ ਤਣਾਅ (30–50)",
          "advice": "ਗੰਭੀਰ ਤਣਾਅ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਮਾਨਸਿਕ ਸਿਹਤ ਮਦਦ ਲਓ ਜਾਂ Tele-MANAS 14416 'ਤੇ ਕਾਲ ਕਰੋ।"
        }
      ]
    }
  },
  "ne": {
    "ui": {
      "govTop": "भारत सरकार • स्वास्थ्य तथा परिवार कल्याण मन्त्रालय",
      "langLabel": "भाषा",
      "dayLabel": "दिन",
      "nightLabel": "रात",
      "headerTitle": "व्यावसायिक स्वास्थ्य विभाग",
      "headerSub": "AIIHPH, कोलकाता • स्वास्थ्य तथा परिवार कल्याण मन्त्रालय, भारत सरकार",
      "backPortal": "ल्याब पोर्टल",
      "backBanner": "डिस्प्ले ब्यानर",
      "footerText": "<strong>AI OHS इनोभेसन ल्याब</strong> — श्रमिक मानसिक स्वास्थ्य स्व-जाँच • AIIH&amp;PH कोलकाता (MoHFW) र RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "के तपाईं संकटमा हुनुहुन्छ वा आफैलाई हानि पुर्‍याउने सोचमा हुनुहुन्छ?",
      "crisisDesc": "स्वास्थ्य तथा परिवार कल्याण मन्त्रालयद्वारा भारतभर निःशुल्क, गोप्य, 24×7 मानसिक स्वास्थ्य सहायता।",
      "crisisCallBtn": "अहिले नै मद्दत लिनुहोस् — Tele-MANAS 14416 मा कल गर्नुहोस् (निःशुल्क, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टल हेर्नुहोस्",
      "heroKicker": "श्रमिक मानसिक स्वास्थ्य र कल्याण • गोप्य स्व-जाँच",
      "heroTitle": "श्रमिक मानसिक स्वास्थ्य स्व-जाँच",
      "heroSubtitle": "चार अन्तर्राष्ट्रिय मान्य जाँच उपकरणमार्फत आफ्नो चिन्ता, मनोदशा, दैनिक कल्याण र तनावको गोप्य जाँच गर्नुहोस्।",
      "privacyBadge": "100% निजी — तपाईंका उत्तरहरू तपाईंको उपकरणमै रहन्छन्",
      "snapshotTitle": "तपाईंको मानसिक स्वास्थ्य जाँच अवस्था",
      "completedLabel": "पूरा भयो",
      "notStartedLabel": "सुरु गर्न तयार",
      "takeCheckBtn": "स्व-जाँच सुरु गर्नुहोस्",
      "retakeBtn": "पुनः जाँच गर्नुहोस्",
      "submitBtn": "मेरो नतिजा हेर्नुहोस्",
      "resetBtn": "उत्तर खाली गर्नुहोस्",
      "printBtn": "प्रिन्ट / सारांश सुरक्षित गर्नुहोस्",
      "answeredOf": "उत्तर दिइयो",
      "unansweredAlert": "नतिजा हेर्नुअघि कृपया सबै प्रश्नहरूको उत्तर दिनुहोस्।",
      "resultTitle": "तपाईंको स्व-जाँच सारांश",
      "scoreLabel": "कुल स्कोर",
      "severityLabel": "जाँच संकेत",
      "guidanceLabel": "सहायक आगामी कदमहरू",
      "disclaimerTitle": "महत्त्वपूर्ण सूचना",
      "disclaimerText": "यो स्व-जाँच शैक्षिक स्क्रिनिङ सहायता मात्र हो, चिकित्सकीय निदान होइन। कृपया चिकित्सक वा परामर्शदातासँग सल्लाह लिनुहोस्।",
      "item9AlertTitle": "तपाईं एक्लो हुनुहुन्न — तत्काल सहायता उपलब्ध छ",
      "item9AlertDesc": "तपाईंले आफैलाई हानि पुर्‍याउने विचार व्यक्त गर्नुभएको छ। कृपया तुरुन्तै Tele-MANAS 14416 (निःशुल्क, 24×7) मा कल गर्नुहोस् वा विश्वसनीय व्यक्ति वा डाक्टरसँग कुरा गर्नुहोस्।"
    },
    "gad7": {
      "name": "चिन्ता जाँच (GAD-7)",
      "shortName": "GAD-7 चिन्ता",
      "badge": "7 प्रश्न • पछिल्लो 2 हप्ता",
      "desc": "सामान्य चिन्ता, छटपटी, अत्यधिक पिर र कार्यस्थलको तनाव जाँच गर्दछ।",
      "timeframe": "पछिल्लो 2 हप्तामा, तलका समस्याहरूले तपाईंलाई कति पटक सताएको छ?",
      "options": [
        "बिल्कुलै होइन (0)",
        "धेरै दिन (1)",
        "आधाभन्दा बढी दिन (2)",
        "लगभग हरेक दिन (3)"
      ],
      "questions": [
        "आत्तिने, चिन्तित वा तनावग्रस्त महसुस हुनु",
        "चिन्ता रोक्न वा नियन्त्रण गर्न नसक्नु",
        "विभिन्न कुराहरूबारे अत्यधिक चिन्ता गर्नु",
        "आराम गर्न गाह्रो हुनु",
        "यति छटपटी हुनु कि चुपचाप बस्न गाह्रो हुनु",
        "सजिलै रिसाउने वा चिडचिडा हुनु",
        "केही नराम्रो हुन लागेको जस्तो डर लाग्नु"
      ],
      "bands": [
        {
          "label": "न्यूनतम चिन्ता (0–4)",
          "advice": "न्यूनतम चिन्ताको संकेत छ। नियमित निद्रा र काममा छोटो विश्राम जारी राख्नुहोस्।"
        },
        {
          "label": "हल्का चिन्ता (5–9)",
          "advice": "हल्का चिन्ता देखिन्छ। गहिरो सास फेर्ने अभ्यास गर्नुहोस् र तनावबारे कुरा गर्नुहोस्।"
        },
        {
          "label": "मध्यम चिन्ता (10–14)",
          "advice": "मध्यम चिन्ता देखिएको छ। डाक्टरसँग सल्लाह लिनुहोस् वा Tele-MANAS (14416) मा कल गर्नुहोस्।"
        },
        {
          "label": "गम्भीर चिन्ता (15–21)",
          "advice": "गम्भीर चिन्ता संकेतित छ। कृपया छिट्टै चिकित्सकीय सहायता लिनुहोस् वा Tele-MANAS 14416 मा कल गर्नुहोस्।"
        }
      ]
    },
    "phq9": {
      "name": "डिप्रेसन जाँच (PHQ-9)",
      "shortName": "PHQ-9 डिप्रेसन",
      "badge": "9 प्रश्न • पछिल्लो 2 हप्ता",
      "desc": "उदासी, रुचिको कमी, थकान, निद्रा र भोकमा परिवर्तन जाँच गर्दछ।",
      "timeframe": "पछिल्लो 2 हप्तामा, तलका समस्याहरूले तपाईंलाई कति पटक सताएको छ?",
      "options": [
        "बिल्कुलै होइन (0)",
        "धेरै दिन (1)",
        "आधाभन्दा बढी दिन (2)",
        "लगभग हरेक दिन (3)"
      ],
      "questions": [
        "कामहरू गर्नमा थोरै रुचि वा आनन्द लाग्नु",
        "उदास, निराश वा हताश महसुस हुनु",
        "निद्रा नलाग्नु वा धेरै सुत्नु",
        "थकित वा कम ऊर्जा महसुस हुनु",
        "भोक नलाग्नु वा धेरै खानु",
        "आफूलाई असफल वा परिवारलाई निराश पारेको जस्तो लाग्नु",
        "समाचारपत्र पढ्दा वा टिभी हेर्दा ध्यान केन्द्रित गर्न गाह्रो हुनु",
        "अरूले देख्ने गरी बिस्तारै बोल्नु/चल्नु वा अत्यधिक छटपटाएर हिँडडुल गर्नु",
        "मर्नु नै ठीक होला वा आफैलाई हानि पुर्‍याउने विचार आउनु"
      ],
      "bands": [
        {
          "label": "न्यूनतम वा छैन (0–4)",
          "advice": "न्यूनतम लक्षण छन्। सन्तुलित आहार र नियमित आराम जारी राख्नुहोस्।"
        },
        {
          "label": "हल्का डिप्रेसन (5–9)",
          "advice": "हल्का लक्षण छन्। हल्का व्यायाम र परिवारसँगको संवाद उपयोगी हुन्छ।"
        },
        {
          "label": "मध्यम डिप्रेसन (10–14)",
          "advice": "मध्यम लक्षण छन्। स्वास्थ्यकर्मी वा Tele-MANAS (14416) सँग परामर्श लिनुहोस्।"
        },
        {
          "label": "मध्यम-गम्भीर डिप्रेसन (15–19)",
          "advice": "मध्यम-गम्भीर लक्षण छन्। छिट्टै डाक्टर वा मानसिक स्वास्थ्य विशेषज्ञलाई भेट्नुहोस्।"
        },
        {
          "label": "गम्भीर डिप्रेसन (20–27)",
          "advice": "गम्भीर लक्षण छन्। कृपया तुरुन्त चिकित्सकीय सेवा लिनुहोस् र Tele-MANAS 14416 मा कल गर्नुहोस्।"
        }
      ]
    },
    "who5": {
      "name": "कल्याण सूचकांक (WHO-5)",
      "shortName": "WHO-5 कल्याण",
      "badge": "5 प्रश्न • पछिल्लो 2 हप्ता",
      "desc": "सकारात्मक ऊर्जा, शान्ति, स्फूर्ति, ताजापन र दैनिक रुचि मापन गर्दछ।",
      "timeframe": "पछिल्लो दुई हप्तामा तपाईंले प्रत्येक कथनअनुसार कस्तो महसुस गर्नुभयो?",
      "options": [
        "सधैँ (5)",
        "अधिकांश समय (4)",
        "आधाभन्दा बढी समय (3)",
        "आधाभन्दा कम समय (2)",
        "कहिलेकाहीँ (1)",
        "कहिल्यै होइन (0)"
      ],
      "questions": [
        "मैले प्रसन्न र राम्रो मन महसुस गरेको छु",
        "मैले शान्त र तनावमुक्त महसुस गरेको छु",
        "मैले सक्रिय र ऊर्जावान महसुस गरेको छु",
        "म बिहान ताजा र आरामदायी महसुस गरेर उठेको छु",
        "मेरो दैनिक जीवन मलाई मन पर्ने कुराहरूले भरिएको छ"
      ],
      "bands": [
        {
          "label": "उच्च कल्याण (70–100%)",
          "advice": "तपाईंको मानसिक कल्याण बलियो छ। यस्तै स्वस्थ दिनचर्या कायम राख्नुहोस्।"
        },
        {
          "label": "मध्यम कल्याण (51–69%)",
          "advice": "मध्यम कल्याण। आराम र सकारात्मक संवादका लागि समय दिनुहोस्।"
        },
        {
          "label": "घटेको कल्याण (29–50%)",
          "advice": "50% वा कम स्कोरले कम कल्याण देखाउँछ। PHQ-9 जाँच गरी Tele-MANAS (14416) मा कुरा गर्नुहोस्।"
        },
        {
          "label": "न्यून कल्याण (0–28%)",
          "advice": "स्कोर कम छ। कृपया डाक्टर वा Tele-MANAS 14416 (निःशुल्क, 24×7) मा सम्पर्क गर्नुहोस्।"
        }
      ]
    },
    "k10": {
      "name": "मनोवैज्ञानिक संकट (K10)",
      "shortName": "K10 संकट",
      "badge": "10 प्रश्न • पछिल्लो 30 दिन",
      "desc": "पछिल्लो महिनाको थकान, आत्तिनु, निराशा र मानसिक तनाव मूल्यांकन गर्दछ।",
      "timeframe": "पछिल्लो 30 दिनमा, तपाईंले कति पटक महसुस गर्नुभयो कि तपाईं...",
      "options": [
        "कहिल्यै होइन (1)",
        "थोरै समय (2)",
        "केही समय (3)",
        "अधिकांश समय (4)",
        "सधैँ (5)"
      ],
      "questions": [
        "...कुनै कारणबिना थकित हुनुहुन्थ्यो?",
        "...आत्तिएको महसुस गर्नुहुन्थ्यो?",
        "...यति आत्तिएको कि केहीले शान्त पार्न सकेन?",
        "...निराश हुनुहुन्थ्यो?",
        "...बेचैन वा अस्थिर हुनुहुन्थ्यो?",
        "...यति बेचैन कि चुप बस्न सक्नुभएन?",
        "...उदास हुनुहुन्थ्यो?",
        "...सबै काम गर्न धेरै गाह्रो लाग्थ्यो?",
        "...यति दुःखी कि केहीले खुसी पार्न सकेन?",
        "...आफैलाई बेकार ठान्नुहुन्थ्यो?"
      ],
      "bands": [
        {
          "label": "कम संकट — स्वस्थ (10–19)",
          "advice": "तपाईंको मानसिक तनाव कम छ। काम र जीवनको सन्तुलन कायम राख्नुहोस्।"
        },
        {
          "label": "हल्का मानसिक संकट (20–24)",
          "advice": "हल्का तनाव छ। पर्याप्त निद्रा र कामबीच विश्राम लिनुहोस्।"
        },
        {
          "label": "मध्यम मानसिक संकट (25–29)",
          "advice": "मध्यम तनाव छ। डाक्टर वा Tele-MANAS (14416) सँग परामर्श लिनुहोस्।"
        },
        {
          "label": "गम्भीर मानसिक संकट (30–50)",
          "advice": "गम्भीर तनाव देखिएको छ। कृपया तुरुन्त मानसिक स्वास्थ्य सहायता वा Tele-MANAS 14416 मा कल गर्नुहोस्।"
        }
      ]
    }
  },
  "sa": {
    "ui": {
      "govTop": "भारतसर्वकारः • स्वास्थ्य-परिवारकल्याण-मन्त्रालयः",
      "langLabel": "भाषा",
      "dayLabel": "दिवा",
      "nightLabel": "रात्रिः",
      "headerTitle": "व्यावसायिक-स्वास्थ्य-विभागः",
      "headerSub": "AIIHPH, कोलकाता • स्वास्थ्य-परिवारकल्याण-मन्त्रालयः, भारतसर्वकारः",
      "backPortal": "प्रयोगशाला-द्वारम्",
      "backBanner": "प्रदर्शन-पट्टिका",
      "footerText": "<strong>AI OHS नवप्रवर्तन-प्रयोगशाला</strong> — श्रमिक-मानसिक-स्वास्थ्य-स्वपरीक्षणम् • AIIH&amp;PH कोलकाता (MoHFW) तथा RLI कोलकाता (DGOSH, MoLE), भारतसर्वकारः",
      "crisisTitle": "किं भवान्/भवती संकटे अस्ति अथवा आत्मपीडनस्य चिन्तनं करोति?",
      "crisisDesc": "स्वास्थ्य-परिवारकल्याण-मन्त्रालयेन भारते सर्वत्र निःशुल्कं गोपनीयं 24×7 मानसिक-स्वास्थ्य-साहाय्यम्।",
      "crisisCallBtn": "अधुना साहाय्यं प्राप्नुयात् — Tele-MANAS 14416 आह्वयतु (निःशुल्कम्, 24×7)",
      "crisisWebBtn": "Tele-MANAS जालपुटं पश्यतु",
      "heroKicker": "श्रमिक-मानसिक-स्वास्थ्यं कल्याणं च • गोपनीय-स्वपरीक्षणम्",
      "heroTitle": "श्रमिक-मानसिक-स्वास्थ्य-स्वपरीक्षणम्",
      "heroSubtitle": "चतुर्भिः प्रमाणितैः मापदण्डैः स्वस्य चिन्तायाः, मनःस्थितेः, दैनन्दिन-कल्याणस्य तनावस्य च गोपनीयं परीक्षणं करोतु।",
      "privacyBadge": "100% गोपनीयम् — भवतः उत्तराणि भवतः यन्त्रे एव तिष्ठन्ति",
      "snapshotTitle": "भवतः स्वपरीक्षण-स्थितिः",
      "completedLabel": "सम्पन्नम्",
      "notStartedLabel": "आरम्भाय सज्जम्",
      "takeCheckBtn": "स्वपरीक्षणम् आरभताम्",
      "retakeBtn": "पुनः परीक्षताम्",
      "submitBtn": "फलं पश्यतु",
      "resetBtn": "उत्तराणि मार्जयतु",
      "printBtn": "मुद्रणं / संग्रहणं करोतु",
      "answeredOf": "उत्तराणि दत्तानि",
      "unansweredAlert": "फलं द्रष्टुं कृपया सर्वेषां प्रश्नानाम् उत्तराणि ददातु।",
      "resultTitle": "भवतः स्वपरीक्षण-सारांशः",
      "scoreLabel": "सकल-अङ्काः",
      "severityLabel": "परीक्षण-संकेतः",
      "guidanceLabel": "साहाय्यक-अग्रिम-पदमानि",
      "disclaimerTitle": "महत्त्वपूर्णा सूचना",
      "disclaimerText": "एतानि परीक्षणानि केवलं प्राथमिक-अवबोधनाय सन्ति, न तु वैद्यकीय-निदानम्। कृपया चिकित्सकस्य परामर्शं गृह्णातु।",
      "item9AlertTitle": "भवान् एकाकी नास्ति — तत्क्षण-साहाय्यम् उपलब्धम् अस्ति",
      "item9AlertDesc": "आत्मपीडनस्य विचाराः सूचिताः। कृपया अधुना एव Tele-MANAS 14416 (निःशुल्कम्, 24×7) इत्यत्र दूरवाणीं करोतु अथवा विश्वस्तेन जनेन चिकित्सकेन वा सह वदतु।"
    },
    "gad7": {
      "name": "चिन्ता-परीक्षणम् (GAD-7)",
      "shortName": "GAD-7 चिन्ता",
      "badge": "7 प्रश्नाः • गत-द्विसप्ताहौ",
      "desc": "सामान्य-चिन्तायाः, अस्थिरतायाः कार्यस्थलीय-तनावस्य च परीक्षणं करोति।",
      "timeframe": "गतेषु द्विषु सप्ताहेषु अधोलिखिताभिः समस्याभिः भवान् कति वारं पीडितः आसीत्?",
      "options": [
        "कदापि न (0)",
        "कतिपय-दिनानि (1)",
        "अर्धात् अधिकानि दिनानि (2)",
        "प्रायः प्रतिदिनम् (3)"
      ],
      "questions": [
        "उद्विग्नता, चिन्ता वा तीव्र-तनावस्य अनुभवः",
        "चिन्तां रोद्धुं वा नियन्त्रयितुम् असमर्थता",
        "विविध-विषयेषु अत्यधिक-चिन्तनम्",
        "विश्राम-ग्रहणे काठिन्यम्",
        "एतादृशी अस्थिरता यत् शान्त्या उपवेष्टुं कठिनं भवति",
        "सुलभतया क्रोधः वा खिज्जनम्",
        "किमपि अशुभं भविष्यति इति भयम्"
      ],
      "bands": [
        {
          "label": "न्यूनतमा चिन्ता (0–4)",
          "advice": "न्यूनतम-चिन्ता अस्ति। सम्यक् निद्रां विश्रामं च अनुवर्तताम्।"
        },
        {
          "label": "स्वल्पा चिन्ता (5–9)",
          "advice": "स्वल्पा चिन्ता दृश्यते। प्राणायामं करोतु तथा चिन्तां सहकर्मिभिः सह वदतु।"
        },
        {
          "label": "मध्यमा चिन्ता (10–14)",
          "advice": "मध्यम-चिन्ता अस्ति। चिकित्सकस्य परामर्शं वा Tele-MANAS (14416) साहाय्यं गृह्णातु।"
        },
        {
          "label": "तीव्रा चिन्ता (15–21)",
          "advice": "तीव्रा चिन्ता सूचिता। कृपया शीघ्रं वैद्यकीय-साहाय्यं वा Tele-MANAS 14416 प्राप्नुयात्।"
        }
      ]
    },
    "phq9": {
      "name": "विषाद-परीक्षणम् (PHQ-9)",
      "shortName": "PHQ-9 विषादः",
      "badge": "9 प्रश्नाः • गत-द्विसप्ताहौ",
      "desc": "उदासीनता, रुच्यभावः, श्रान्तिः, निद्रा-क्षुधा-परिवर्तनस्य च परीक्षणम्।",
      "timeframe": "गतेषु द्विषु सप्ताहेषु अधोलिखिताभिः समस्याभिः भवान् कति वारं पीडितः आसीत्?",
      "options": [
        "कदापि न (0)",
        "कतिपय-दिनानि (1)",
        "अर्धात् अधिकानि दिनानि (2)",
        "प्रायः प्रतिदिनम् (3)"
      ],
      "questions": [
        "कार्येषु अल्पा रुचिः आनन्दो वा",
        "उदासः, विषादग्रस्तः वा निराशः अनुभवः",
        "निद्रायाः काठिन्यम् अथवा अत्यधिक-निद्रा",
        "श्रान्तिः वा ऊर्जायाः न्यूनता",
        "क्षुधाभावः वा अत्यधिक-भोजनम्",
        "स्वस्य विषये न्यूनता-भावः — असफलतायाः वा कुटुम्ब-निराशायाः अनुभवः",
        "पठने वा दूरदर्शन-दर्शने एकाग्रतायाः काठिन्यम्",
        "अन्यैः लक्षितं यथा शनैः चलनं भाषणं वा, अथवा अत्यधिक-अस्थिरतया भ्रमणम्",
        "मरणं वरम् अथवा आत्मपीडनस्य विचाराः"
      ],
      "bands": [
        {
          "label": "न्यूनतमः विषादः (0–4)",
          "advice": "न्यूनतमाः संयुक्ताः अङ्काः। नियमितं विश्रामं सन्तुलितम् आहारं च पालयतु।"
        },
        {
          "label": "स्वल्पः विषादः (5–9)",
          "advice": "स्वल्प-लक्षणानि सन्ति। व्यायामः मित्रसंवादश्च उपकारकाः भवन्ति।"
        },
        {
          "label": "मध्यमः विषादः (10–14)",
          "advice": "मध्यम-लक्षणानि सन्ति। चिकित्सकस्य वा Tele-MANAS (14416) साहाय्यं गृह्णातु।"
        },
        {
          "label": "मध्यम-तीव्रः विषादः (15–19)",
          "advice": "शीघ्रं चिकित्सकस्य मानसिक-स्वास्थ्य-विशेषज्ञस्य वा परामर्शं लभताम्।"
        },
        {
          "label": "तीव्रः विषादः (20–27)",
          "advice": "कृपया तत्क्षणं वैद्यकीय-साहाय्यं तथा Tele-MANAS 14416 आह्वानं करोतु।"
        }
      ]
    },
    "who5": {
      "name": "कल्याण-सूचकाङ्कः (WHO-5)",
      "shortName": "WHO-5 कल्याणम्",
      "badge": "5 प्रश्नाः • गत-द्विसप्ताहौ",
      "desc": "सकारात्मक-ऊर्जायाः, शान्तेः, स्फूर्तेः, विश्रामस्य दैनन्दिन-रुचेः च मापनम्।",
      "timeframe": "गतेषु द्विषु सप्ताहेषु भवान् प्रत्येकस्मिन् कथने कथम् अनुभूतवान् इति चिनोतु।",
      "options": [
        "सर्वदा (5)",
        "प्रायशः (4)",
        "अर्धसमयात् अधिकम् (3)",
        "अर्धसमयात् न्यूनम् (2)",
        "कदाचित् (1)",
        "कदापि न (0)"
      ],
      "questions": [
        "अहं प्रसन्नः सुमनस्कश्च अनुभूतवान्",
        "अहं शान्तः निश्चिन्तश्च अनुभूतवान्",
        "अहं सक्रियः ऊर्जस्वलश्च अनुभूतवान्",
        "प्रातः जागरणे नवता विश्रामश्च अनुभूतः",
        "मम दैनन्दिनं जीवनं रुचिकरैः विषयैः पूर्णम् अस्ति"
      ],
      "bands": [
        {
          "label": "उच्च-कल्याणम् (70–100%)",
          "advice": "भवतः मानसिक-कल्याणं दृढम् अस्ति। स्वस्थ-दिनचर्यां पालयतु।"
        },
        {
          "label": "मध्यम-कल्याणम् (51–69%)",
          "advice": "मध्यमं कल्याणम्। विश्रामाय संवादाय च समयं ददातु।"
        },
        {
          "label": "न्यूनित-कल्याणम् (29–50%)",
          "advice": "50% वा न्यूनः अङ्कः न्यूनित-कल्याणं सूचयति। PHQ-9 परीक्षणं Tele-MANAS (14416) च अनुसरतु।"
        },
        {
          "label": "अल्प-कल्याणम् (0–28%)",
          "advice": "कृपया चिकित्सकं वा Tele-MANAS 14416 (निःशुल्कम्, 24×7) सम्पर्कयतु।"
        }
      ]
    },
    "k10": {
      "name": "मानसिक-क्लेश-मापनम् (K10)",
      "shortName": "K10 क्लेशः",
      "badge": "10 प्रश्नाः • गत-30-दिनानि",
      "desc": "गतमासस्य श्रान्तेः, उद्वेगस्य, नैराश्यस्य च समग्र-मानसिक-भारस्य मूल्याङ्कनम्।",
      "timeframe": "गतेषु 30 दिनेषु भवान् कति वारं अनुभूतवान् यत्...",
      "options": [
        "कदापि न (1)",
        "स्वल्प-समयः (2)",
        "कञ्चित् समयम् (3)",
        "प्रायः सर्वदा (4)",
        "सर्वदा (5)"
      ],
      "questions": [
        "...विना कारणेन श्रान्तः आसीत्?",
        "...उद्विग्नः आसीत्?",
        "...एतादृश-उद्विग्नः यत् किमपि शान्तं न अकरोत्?",
        "...निराशः आसीत्?",
        "...अस्थिरः वा चञ्चलः आसीत्?",
        "...एतादृश-अस्थिरः यत् उपवेष्टुं न शक्तः?",
        "...उदासः आसीत्?",
        "...सर्वं कार्यम् अतिकठिनं भासते स्म?",
        "...एतादृश-दुःखितः यत् किमपि सुखं न ददाति स्म?",
        "...स्वयं व्यर्थं मन्यते स्म?"
      ],
      "bands": [
        {
          "label": "न्यून-क्लेशः — स्वस्थः (10–19)",
          "advice": "मानसिक-क्लेशः न्यूनः अस्ति। कार्य-जीवन-सन्तुलनं रक्षतु।"
        },
        {
          "label": "स्वल्प-क्लेशः (20–24)",
          "advice": "स्वल्प-क्लेशः अस्ति। सम्यक् निद्रां विश्रामं च स्वीकरोतु।"
        },
        {
          "label": "मध्यम-क्लेशः (25–29)",
          "advice": "मध्यम-क्लेशः सूचितः। चिकित्सकेन वा Tele-MANAS (14416) द्वारा परामर्शं लभताम्।"
        },
        {
          "label": "तीव्र-क्लेशः (30–50)",
          "advice": "तीव्र-क्लेशः अस्ति। कृपया शीघ्रं विशेषज्ञ-साहाय्यं वा Tele-MANAS 14416 प्राप्नुयात्।"
        }
      ]
    }
  },
  "kok": {
    "ui": {
      "govTop": "भारत सरकार • भलायकी आनी कुटुंब कल्याण मंत्रालय",
      "langLabel": "भास",
      "dayLabel": "दीस",
      "nightLabel": "रात",
      "headerTitle": "वेवसायीक भलायकी विभाग",
      "headerSub": "AIIHPH, कोलकाता • भलायकी आनी कुटुंब कल्याण मंत्रालय, भारत सरकार",
      "backPortal": "लॅब पोर्टल",
      "backBanner": "डिस्प्ले बॅनर",
      "footerText": "<strong>AI OHS इनोव्हेशन लॅब</strong> — कामगार मानसीक भलायकी स्व-तपासणी • AIIH&amp;PH कोलकाता (MoHFW) आनी RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "तुमी संकश्टांत आसात वा स्वताक इजा करपाचो विचार करतात?",
      "crisisDesc": "भलायकी आनी कुटुंब कल्याण मंत्रालया वरवीं भारतभर फुकट, गुप्त, 24×7 मानसीक भलायकी मदत.",
      "crisisCallBtn": "आतांच मदत घेयात — Tele-MANAS 14416 चेर कॉल करात (फुकट, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टलाक भेट दियात",
      "heroKicker": "कामगार मानसीक भलायकी आनी कल्याण • गुप्त स्व-तपासणी",
      "heroTitle": "कामगार मानसीक भलायकी स्व-तपासणी",
      "heroSubtitle": "चार आंतरराष्ट्रीय मान्यता आशिल्ल्या साधनांनी तुमची चिंता, मनःस्थिती, दिसाळी भलायकी आनी ताणाची गुप्त तपासणी करात.",
      "privacyBadge": "100% खाजगी — तुमच्यो जापो तुमच्या उपकरणाचेरच उरतात",
      "snapshotTitle": "तुमची मानसीक भलायकी तपासणी स्थिती",
      "completedLabel": "पूर्ण जाली",
      "notStartedLabel": "सुरू करपाक तयार",
      "takeCheckBtn": "स्व-तपासणी सुरू करात",
      "retakeBtn": "परतून तपासात",
      "submitBtn": "म्हजो निकाल पळयात",
      "resetBtn": "जापो पुसात",
      "printBtn": "छापात / सारांश सांबाळात",
      "answeredOf": "जापो दिल्यो",
      "unansweredAlert": "निकाल पळोवचे पयलीं कृपया सगळ्या प्रस्नांच्यो जापो दियात.",
      "resultTitle": "तुमचो स्व-तपासणी सारांश",
      "scoreLabel": "एकूण गुण",
      "severityLabel": "तपासणी संकेत",
      "guidanceLabel": "मदतीचीं फुडलीं पावलां",
      "disclaimerTitle": "महत्वाची सुचोवणी",
      "disclaimerText": "हीं साधनां फक्त प्राथमिक तपासणे खातीर आसात, वैजकी निदान न्हय. कृपया दोतोराचो सल्लो घेयात.",
      "item9AlertTitle": "तुमी एकटे नात — तात्काळ मदत उपलब्ध आसा",
      "item9AlertDesc": "तुमी स्वताक इजा करपाचे विचार दाखयल्यात. कृपया रोखडेच Tele-MANAS 14416 (फुकट, 24×7) चेर कॉल करात वा दोतोरा कडेन उलयत."
    },
    "gad7": {
      "name": "चिंता तपासणी (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 प्रस्न • फाटले 2 सप्तक",
      "desc": "सामान्य चिंता, अस्वस्थता आनी कामाच्या ताणाची तपासणी करता.",
      "timeframe": "फाटल्या 2 सप्तकांत सकयल्या अडचणींनी तुमकां कितले फावट त्रास जालो?",
      "options": [
        "अजिबात ना (0)",
        "कांय दीस (1)",
        "अर्ध्या परस चड दीस (2)",
        "जवळपास दर दिसा (3)"
      ],
      "questions": [
        "अस्वस्थ, चिंताग्रस्त वा ताणाखाला जाणवप",
        "चिंता थांबोवंक न येवप वा नियंत्रण दवरूंक न येवप",
        "वेगवेगळ्या गजालींची खूप चिंता करप",
        "विश्रांती घेवपाक त्रास जावप",
        "इतलें अस्वस्थ दिसप की शांतायेन बसप कठीण जावप",
        "सुलभतायेन राग येवप वा चिडचिड जावप",
        "किदेंय वायट घडटलें अशें भय दिसप"
      ],
      "bands": [
        {
          "label": "कमी चिंता (0–4)",
          "advice": "कमी चिंता आसा. बरी न्हीद आनी कामा मदीं थोडो विसावो घेयात."
        },
        {
          "label": "सौम्य चिंता (5–9)",
          "advice": "सौम्य चिंता दिसता. खोल श्वास घेवपाचो सराव करात."
        },
        {
          "label": "मध्यम चिंता (10–14)",
          "advice": "मध्यम चिंता आसा. दोतोरा कडेन वा Tele-MANAS (14416) कडेन उलयत."
        },
        {
          "label": "तीव्र चिंता (15–21)",
          "advice": "तीव्र चिंता आसा. कृपया रोखडीच वैजकी मदत घेयात वा Tele-MANAS 14416 चेर कॉल करात."
        }
      ]
    },
    "phq9": {
      "name": "उदासी तपासणी (PHQ-9)",
      "shortName": "PHQ-9 उदासी",
      "badge": "9 प्रस्न • फाटले 2 सप्तक",
      "desc": "उदासी, कामांत रस नासप, थकवा आनी न्हीद/भुकेचे बदल तपासता.",
      "timeframe": "फाटल्या 2 सप्तकांत सकयल्या अडचणींनी तुमकां कितले फावट त्रास जालो?",
      "options": [
        "अजिबात ना (0)",
        "कांय दीस (1)",
        "अर्ध्या परस चड दीस (2)",
        "जवळपास दर दिसा (3)"
      ],
      "questions": [
        "गोष्टी करपाक उणो रस वा आनंद दिसप",
        "उदास, निराश वा हताश दिसप",
        "न्हीद येवपाक त्रास जावप वा खूप न्हीद येवप",
        "थकवा जाणवप वा शक्त उणी दिसप",
        "भूक ना लागप वा खूप खावप",
        "स्वता विशीं वायट दिसप वा अपेशी जाल्ले भशेन दिसप",
        "पेपर वाचपाक वा टीव्ही पळोवपाक लक्ष लागना जावप",
        "हेरांक कळटलें इतलें हळू चलप/उलोवप वा खूप अस्वस्थ जावन भोंवप",
        "मरप बरें वा स्वताक इजा करपाचे विचार येवप"
      ],
      "bands": [
        {
          "label": "कमी वा ना (0–4)",
          "advice": "लक्षणां खूप कमी आसात. नियमित विश्रांती आनी बरें जेवण घेयात."
        },
        {
          "label": "सौम्य उदासी (5–9)",
          "advice": "सौम्य लक्षणां आसात. हलको व्यायाम आनी कुटुंबा कडेन संवाद मदत करतलो."
        },
        {
          "label": "मध्यम उदासी (10–14)",
          "advice": "मध्यम लक्षणां आसात. दोतोराचो सल्लो वा Tele-MANAS (14416) मदत घेयात."
        },
        {
          "label": "मध्यम-तीव्र उदासी (15–19)",
          "advice": "बेगीन दोतोरा कडेन वा Tele-MANAS 14416 कडेन संपर्क साधात."
        },
        {
          "label": "तीव्र उदासी (20–27)",
          "advice": "कृपया तात्काळ वैजकी मदत घेयात आनी Tele-MANAS 14416 चेर कॉल करात."
        }
      ]
    },
    "who5": {
      "name": "भलायकी निर्देशांक (WHO-5)",
      "shortName": "WHO-5 भलायकी",
      "badge": "5 प्रस्न • फाटले 2 सप्तक",
      "desc": "सकारात्मक मनःस्थिती, शांतता आनी दिसाळो उत्साह मेजता.",
      "timeframe": "फाटल्या दोन सप्तकांत तुमकां सकयल्या विधानां प्रमाण कशें दिसलें तें निवडात.",
      "options": [
        "सगळो वेळ (5)",
        "चडसो वेळ (4)",
        "अर्ध्या परस चड वेळ (3)",
        "अर्ध्या परस उणो वेळ (2)",
        "थोडे वेळ (1)",
        "केन्नाच ना (0)"
      ],
      "questions": [
        "हांव खुशाल आनी बरे मनःस्थितींत आसलों",
        "हांव शांत आनी ताणमुक्त आसलों",
        "हांव सक्रीय आनी उमेदी आसलों",
        "सकाळीं उठतना म्हाका ताजें आनी विसविल्लें दिसलें",
        "म्हजें दिसाळें जिवीत म्हाका आवडपी गजालींनी भरिल्लें आसा"
      ],
      "bands": [
        {
          "label": "उच्च भलायकी (70–100%)",
          "advice": "तुमची मानसीक भलायकी बरी आसा. ही बरी दिनचर्या अशीच दवरात."
        },
        {
          "label": "मध्यम भलायकी (51–69%)",
          "advice": "मध्यम भलायकी. विश्रांती आनी सकारात्मक संवादाक वेळ दियात."
        },
        {
          "label": "कमी जाल्ली भलायकी (29–50%)",
          "advice": "50% वा उणे गुण कमी भलायकी दाखयतात. PHQ-9 तपासात आनी Tele-MANAS (14416) कडेन उलयत."
        },
        {
          "label": "अल्प भलायकी (0–28%)",
          "advice": "कृपया दोतोराचो वा Tele-MANAS 14416 (फुकट, 24×7) चो संपर्क साधात."
        }
      ]
    },
    "k10": {
      "name": "मानसीक ताण (K10)",
      "shortName": "K10 ताण",
      "badge": "10 प्रस्न • फाटले 30 दीस",
      "desc": "फाटल्या म्हयन्यांतलो थकवा, अस्वस्थता आनी मानसीक ताण मेजता.",
      "timeframe": "फाटल्या 30 दिसांनी, तुमकां कितले फावट अशें दिसलें की तुमी...",
      "options": [
        "केन्नाच ना (1)",
        "थोडो वेळ (2)",
        "कांय वेळ (3)",
        "चडसो वेळ (4)",
        "सगळो वेळ (5)"
      ],
      "questions": [
        "...कसल्याच कारणा बगर थकिल्ले?",
        "...घाबरिल्ले वा चिंताग्रस्त आसले?",
        "...इतले अस्वस्थ की कशानूय शांत जायनासले?",
        "...निराश आसले?",
        "...बेचैन वा अस्थिर आसले?",
        "...इतले बेचैन की शांत बसूंक शकनासले?",
        "...उदास आसले?",
        "...दरेक कामाक खूब कष्ट लागतात अशें दिसतालें?",
        "...इतले दुखी की कशानूय खोस जायनासली?",
        "...स्वताक निरुपयोगी समजताले?"
      ],
      "bands": [
        {
          "label": "कमी ताण — बरे (10–19)",
          "advice": "ताण कमी आसा. कामाचो आनी जिविताचो समतोल राखून दवरात."
        },
        {
          "label": "सौम्य मानसीक ताण (20–24)",
          "advice": "सौम्य ताण आसा. न्हीद आनी विसाव्याक प्राधान्य दियात."
        },
        {
          "label": "मध्यम मानसीक ताण (25–29)",
          "advice": "मध्यम ताण आसा. दोतोरा कडेन वा Tele-MANAS (14416) कडेन उलयत."
        },
        {
          "label": "तीव्र मानसीक ताण (30–50)",
          "advice": "तीव्र ताण आसा. कृपया रोखडीच मदत घेयात वा Tele-MANAS 14416 चेर कॉल करात."
        }
      ]
    }
  },
  "mai": {
    "ui": {
      "govTop": "भारत सरकार • स्वास्थ्य एवं परिवार कल्याण मंत्रालय",
      "langLabel": "भाषा",
      "dayLabel": "दिन",
      "nightLabel": "राति",
      "headerTitle": "व्यावसायिक स्वास्थ्य विभाग",
      "headerSub": "AIIHPH, कोलकाता • स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार",
      "backPortal": "लैब पोर्टल",
      "backBanner": "डिस्प्ले बैनर",
      "footerText": "<strong>AI OHS इनोवेशन लैब</strong> — श्रमिक मानसिक स्वास्थ्य स्व-जाँच • AIIH&amp;PH कोलकाता (MoHFW) आ RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "की अहाँ संकट मे छी वा अपने केँ नुकसान पहुँचेबाक सोचि रहल छी?",
      "crisisDesc": "स्वास्थ्य एवं परिवार कल्याण मंत्रालय द्वारा संपूर्ण भारत मे निःशुल्क, गोपनीय, 24×7 मानसिक स्वास्थ्य सहायता।",
      "crisisCallBtn": "अखने सहायता लिअ — Tele-MANAS 14416 पर कॉल करू (निःशुल्क, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टल पर जाउ",
      "heroKicker": "श्रमिक मानसिक स्वास्थ्य एवं कल्याण • गोपनीय स्व-जाँच",
      "heroTitle": "श्रमिक मानसिक स्वास्थ्य स्व-जाँच",
      "heroSubtitle": "चारि अंतर्राष्ट्रीय स्तर पर मान्य जाँच उपकरण सँ अपन चिंता, मनोदशा, दैनिक कल्याण आ तनावक गोपनीय जाँच करू।",
      "privacyBadge": "100% निजी — अहाँक उत्तर अहाँक उपकरण पर सुरक्षित रहैत अछि",
      "snapshotTitle": "अहाँक मानसिक स्वास्थ्य जाँच स्थिति",
      "completedLabel": "पूर्ण भेल",
      "notStartedLabel": "शुरू करबाक लेल तैयार",
      "takeCheckBtn": "स्व-जाँच शुरू करू",
      "retakeBtn": "पुनः जाँच करू",
      "submitBtn": "हमर परिणाम देखू",
      "resetBtn": "उत्तर साफ करू",
      "printBtn": "प्रिंट / सारांश सहेजू",
      "answeredOf": "उत्तर देल गेल",
      "unansweredAlert": "परिणाम देखबा सँ पहिने कृपया सभ प्रश्नक उत्तर दिअ।",
      "resultTitle": "अहाँक स्व-जाँच सारांश",
      "scoreLabel": "कुल स्कोर",
      "severityLabel": "जाँच संकेत",
      "guidanceLabel": "सहायक आगूक कदम",
      "disclaimerTitle": "महत्वपूर्ण सूचना",
      "disclaimerText": "ई स्व-जाँच मात्र प्राथमिक जानकारी लेल अछि, चिकित्सीय निदान नहि। कृपया डॉक्टर वा परामर्शदाता सँ संपर्क करू।",
      "item9AlertTitle": "अहाँ एकसर नहि छी — तुरंत सहायता उपलब्ध अछि",
      "item9AlertDesc": "अहाँ अपने केँ नुकसान पहुँचेबाक विचार बतेलहुँ अछि। कृपया तुरंत Tele-MANAS 14416 (निःशुल्क, 24×7) पर कॉल करू वा डॉक्टर सँ बात करू।"
    },
    "gad7": {
      "name": "चिंता जाँच (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 प्रश्न • पाछिला 2 सप्ताह",
      "desc": "सामान्य चिंता, बेचैनी आ कार्यस्थलक तनावक जाँच करैत अछि।",
      "timeframe": "पाछिला 2 सप्ताह मे अहाँ नीचाँ देल समस्या सँ कतेक बेर परेशान भेल छी?",
      "options": [
        "बिल्कुल नहि (0)",
        "किछु दिन (1)",
        "आधा सँ बेसी दिन (2)",
        "लगभग प्रतिदिन (3)"
      ],
      "questions": [
        "घबराहट, चिंता वा तनाव महसूस करब",
        "चिंता केँ रोकब वा नियंत्रण मे राखब कठिन लगनाइ",
        "भिन्न-भिन्न बातक लेल बहुत बेसी चिंता करब",
        "आराम करबा मे कठिनाई होनाइ",
        "एतेक बेचैन रहब जे चुप बैसब कठिन भऽ जाय",
        "सहजे चिड़चिड़ा वा खिसिया जायब",
        "किछु खराब हेबाक डर लगनाइ"
      ],
      "bands": [
        {
          "label": "न्यूनतम चिंता (0–4)",
          "advice": "न्यूनतम चिंता अछि। नियमित नीन्द आ काज मे छोट विश्राम राखू।"
        },
        {
          "label": "हल्का चिंता (5–9)",
          "advice": "हल्का चिंता अछि। गहीर श्वासक अभ्यास करू आ चिंता साझा करू।"
        },
        {
          "label": "मध्यम चिंता (10–14)",
          "advice": "मध्यम चिंता अछि। डॉक्टर सँ मिलू वा Tele-MANAS (14416) पर कॉल करू।"
        },
        {
          "label": "गंभीर चिंता (15–21)",
          "advice": "गंभीर चिंता अछि। कृपया शीघ्र चिकित्सकीय सहायता वा Tele-MANAS 14416 पर कॉल करू।"
        }
      ]
    },
    "phq9": {
      "name": "अवसाद जाँच (PHQ-9)",
      "shortName": "PHQ-9 अवसाद",
      "badge": "9 प्रश्न • पाछिला 2 सप्ताह",
      "desc": "उदासी, रुचिक कमी, थकान आ नीन्द/भूक मे बदलावक जाँच करैत अछि।",
      "timeframe": "पाछिला 2 सप्ताह मे अहाँ नीचाँ देल समस्या सँ कतेक बेर परेशान भेल छी?",
      "options": [
        "बिल्कुल नहि (0)",
        "किछु दिन (1)",
        "आधा सँ बेसी दिन (2)",
        "लगभग प्रतिदिन (3)"
      ],
      "questions": [
        "काज मे कम रुचि वा आनंद महसूस करब",
        "उदास, निराश वा हताश महसूस करब",
        "नीन्द अबै मे कठिनाई वा बहुत बेसी सुतब",
        "थकान वा कम ऊर्जा महसूस करब",
        "भूक कम लगनाइ वा बहुत बेसी खायब",
        "अपन बारे मे खराब लगनाइ वा असफल महसूस करब",
        "अखबार पढ़ब वा टीवी देखब मे ध्यान केंद्रित करब कठिन लगनाइ",
        "दोसर केँ देखाय एतेक धीरे चलब/बोलब वा बहुत बेचैन भऽ घुमब",
        "मरब नीक वा अपने केँ नुकसान पहुँचेबाक विचार आनाइ"
      ],
      "bands": [
        {
          "label": "न्यूनतम वा नहि (0–4)",
          "advice": "न्यूनतम लक्षण अछि। नियमित आराम आ संतुलित भोजन राखू।"
        },
        {
          "label": "हल्का अवसाद (5–9)",
          "advice": "हल्का लक्षण अछि। टहलनाइ आ परिवार सँ बात करब लाभदायक होयत।"
        },
        {
          "label": "मध्यम अवसाद (10–14)",
          "advice": "मध्यम लक्षण अछि। डॉक्टर वा Tele-MANAS (14416) सँ संपर्क करू।"
        },
        {
          "label": "मध्यम-गंभीर अवसाद (15–19)",
          "advice": "शीघ्र डॉक्टर वा मानसिक स्वास्थ्य विशेषज्ञ सँ मिलू वा Tele-MANAS 14416 पर कॉल करू।"
        },
        {
          "label": "गंभीर अवसाद (20–27)",
          "advice": "कृपया तुरंत चिकित्सकीय मदद लिअ आ Tele-MANAS 14416 पर कॉल करू।"
        }
      ]
    },
    "who5": {
      "name": "कल्याण सूचकांक (WHO-5)",
      "shortName": "WHO-5 कल्याण",
      "badge": "5 प्रश्न • पाछिला 2 सप्ताह",
      "desc": "सकारात्मक ऊर्जा, शांति आ दैनिक रुचिक आकलन करैत अछि।",
      "timeframe": "पाछिला दू सप्ताह मे अहाँ प्रत्येक कथनक अनुसार केहन महसूस कयलहुँ से चुनू।",
      "options": [
        "हर समय (5)",
        "अधिकांश समय (4)",
        "आधा सँ बेसी समय (3)",
        "आधा सँ कम समय (2)",
        "किछु समय (1)",
        "कखनो नहि (0)"
      ],
      "questions": [
        "हम प्रसन्न आ नीक मन सँ महसूस कयलहुँ अछि",
        "हम शांत आ तनावमुक्त महसूस कयलहुँ अछि",
        "हम सक्रिय आ ऊर्जावान महसूस कयलहुँ अछि",
        "हम भोर मे तरोताजा आ विश्रामपूर्ण उठलहुँ",
        "हमर दैनिक जीवन रुचिकर बात सँ भरल रहल अछि"
      ],
      "bands": [
        {
          "label": "उच्च कल्याण (70–100%)",
          "advice": "अहाँक मानसिक कल्याण मजबूत अछि। ई नीक दिनचर्या कायम राखू।"
        },
        {
          "label": "मध्यम कल्याण (51–69%)",
          "advice": "मध्यम कल्याण। आराम आ बातचीतक लेल समय निकालू।"
        },
        {
          "label": "कम कल्याण (29–50%)",
          "advice": "50% वा कम स्कोर कम कल्याण देखबैत अछि। PHQ-9 जाँच करू आ Tele-MANAS (14416) सँ बात करू।"
        },
        {
          "label": "निम्न कल्याण (0–28%)",
          "advice": "कृपया डॉक्टर वा Tele-MANAS 14416 (निःशुल्क, 24×7) सँ संपर्क करू।"
        }
      ]
    },
    "k10": {
      "name": "मनोवैज्ञानिक संकट (K10)",
      "shortName": "K10 संकट",
      "badge": "10 प्रश्न • पाछिला 30 दिन",
      "desc": "पाछिला मासक थकावट, घबराहट आ मानसिक दबावक आकलन करैत अछि।",
      "timeframe": "पाछिला 30 दिन मे अहाँ कतेक बेर महसूस कयलहुँ जे अहाँ...",
      "options": [
        "कखनो नहि (1)",
        "थोड़ समय (2)",
        "किछु समय (3)",
        "अधिकांश समय (4)",
        "हर समय (5)"
      ],
      "questions": [
        "...बिना कारण थकल छलहुँ?",
        "...घबरायल छलहुँ?",
        "...एतेक घबरायल जे किछु शांत नहि कऽ सकल?",
        "...निराश छलहुँ?",
        "...बेचैन वा अस्थिर छलहुँ?",
        "...एतेक बेचैन जे चुप नहि बैसि सकलहुँ?",
        "...उदास छलहुँ?",
        "...सभ काज बहुत कठिन लगैत छल?",
        "...एतेक दुखी जे किछु प्रसन्न नहि कऽ सकल?",
        "...अपने केँ बेकार बुझैत छलहुँ?"
      ],
      "bands": [
        {
          "label": "कम संकट — स्वस्थ (10–19)",
          "advice": "तनाव कम अछि। काज आ जीवनक संतुलन बनाकय राखू।"
        },
        {
          "label": "हल्का संकट (20–24)",
          "advice": "हल्का तनाव अछि। नीन्द आ विश्राम पर ध्यान दिअ।"
        },
        {
          "label": "मध्यम संकट (25–29)",
          "advice": "मध्यम तनाव अछि। डॉक्टर वा Tele-MANAS (14416) सँ बात करू।"
        },
        {
          "label": "गंभीर संकट (30–50)",
          "advice": "गंभीर तनाव अछि। कृपया तुरंत मदद लिअ वा Tele-MANAS 14416 पर कॉल करू।"
        }
      ]
    }
  },
  "doi": {
    "ui": {
      "govTop": "भारत सरकार • सेहत ते परिवार कल्याण मंत्रालय",
      "langLabel": "भासा",
      "dayLabel": "दिन",
      "nightLabel": "रात",
      "headerTitle": "कारोबारी सेहत विभाग",
      "headerSub": "AIIHPH, कोलकाता • सेहत ते परिवार कल्याण मंत्रालय, भारत सरकार",
      "backPortal": "लैब पोर्टल",
      "backBanner": "डिस्प्ले बैनर",
      "footerText": "<strong>AI OHS इनोवेशन लैब</strong> — कम्मकारें दी मानसिक सेहत जाँच • AIIH&amp;PH कोलकाता (MoHFW) ते RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "क्या तुस संकट च ओ जां अपने आप गी नुकसान पजाने दा सोचदे ओ?",
      "crisisDesc": "सेहत ते परिवार कल्याण मंत्रालय पासेआ पूरे भारत च मुफ्त, गुप्त, 24×7 मानसिक सेहत मदद।",
      "crisisCallBtn": "हुणै मदद लैओ — Tele-MANAS 14416 पर कॉल करो (मुफ्त, 24×7)",
      "crisisWebBtn": "Tele-MANAS पोर्टल पर जाओ",
      "heroKicker": "कम्मकारें दी मानसिक सेहत ते भलाई • गुप्त स्व-जाँच",
      "heroTitle": "कम्मकारें दी मानसिक सेहत स्व-जाँच",
      "heroSubtitle": "चार मान्य पैमानें राहे अपनी चिंता, मन दी हालत, रोज़ दी भलाई ते तनाव दी गुप्त जाँच करो।",
      "privacyBadge": "100% निजी — तुंदा जवाब तुंदे उपकरण पर गै रौंह्दे न",
      "snapshotTitle": "तुंदी मानसिक सेहत जाँच स्थिति",
      "completedLabel": "पूरा होआ",
      "notStartedLabel": "शुरू करने लेई तैयार",
      "takeCheckBtn": "स्व-जाँच शुरू करो",
      "retakeBtn": "परतियै जाँच करो",
      "submitBtn": "मेरा नतीजा दिक्खो",
      "resetBtn": "जवाब साफ करो",
      "printBtn": "प्रिंट / सार सहेजो",
      "answeredOf": "जवाब दित्ते",
      "unansweredAlert": "नतीजा दिक्खने शा पैह्ले किरपा करियै सारे सवालें दे जवाब देओ।",
      "resultTitle": "तुंदा स्व-जाँच सार",
      "scoreLabel": "कुल स्कोर",
      "severityLabel": "जाँच संकेत",
      "guidanceLabel": "मददगार अगले कदम",
      "disclaimerTitle": "जरूरी सूचना",
      "disclaimerText": "एह् स्व-जाँच सिर्फ शुरुआती जानकारी लेई ऐ, डाक्टरी इलाज जां निदान नेईं। किरपा करियै डाक्टर कन्नै सलाह करो।",
      "item9AlertTitle": "तुस कल्ले नेईं ओ — तुरंत मदद उपलब्ध ऐ",
      "item9AlertDesc": "तुसें अपने आप गी नुकसान पजाने दे विचार दस्से न। किरपा करियै तुरंत Tele-MANAS 14416 (मुफ्त, 24×7) पर कॉल करो जां डाक्टर कन्नै गल्ल करो।"
    },
    "gad7": {
      "name": "चिंता जाँच (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 सवाल • पिछले 2 हफ्ते",
      "desc": "आम चिंता, बेचैनी ते कम्म दे तनाव दी जाँच करदा ऐ।",
      "timeframe": "पिछले 2 हफ्तें च तुसें हेठ दित्ती समस्यां कन्नै किन्नी बारी परेशानी महसूस कीती?",
      "options": [
        "बिल्कुल नेईं (0)",
        "कई दिन (1)",
        "अद्धे शा मते दिन (2)",
        "लगभग हर रोज़ (3)"
      ],
      "questions": [
        "घबराहट, चिंता जां तनाव महसूस करना",
        "चिंता गी रोकना जां काबू च रक्खना मुश्किल लगना",
        "अलग-अलग गल्लें लेई मती चिंता करना",
        "आराम करने च मुश्किल औना",
        "इन्ना बेचैन होना के टिकियै बैह्ना मुश्किल होए",
        "सौखेआ गै चिड़चिड़ा जां गुस्से होई जाना",
        "डर लगना जियां किश माड़ा होने आला ऐ"
      ],
      "bands": [
        {
          "label": "घट्ट चिंता (0–4)",
          "advice": "चिंता बहुत घट्ट ऐ। चंगी नींदर ते कम्म च छोटे विश्राम जारी रक्खो।"
        },
        {
          "label": "हल्की चिंता (5–9)",
          "advice": "हल्की चिंता ऐ। डूंगे साह् लैने दा अभ्यास करो।"
        },
        {
          "label": "दरमियानी चिंता (10–14)",
          "advice": "दरमियानी चिंता ऐ। डाक्टर गी मिलो जां Tele-MANAS (14416) पर कॉल करो।"
        },
        {
          "label": "तेज़ चिंता (15–21)",
          "advice": "तेज़ चिंता ऐ। किरपा करियै तुरंत डाक्टरी मदद लैओ जां Tele-MANAS 14416 पर कॉल करो।"
        }
      ]
    },
    "phq9": {
      "name": "उदासी जाँच (PHQ-9)",
      "shortName": "PHQ-9 उदासी",
      "badge": "9 सवाल • पिछले 2 हफ्ते",
      "desc": "उदासी, दिलचस्पी दी कमी, थकावट ते नींदर/भुक्ख च बदलाव दी जाँच करदा ऐ।",
      "timeframe": "पिछले 2 हफ्तें च तुसें हेठ दित्ती समस्यां कन्नै किन्नी बारी परेशानी महसूस कीती?",
      "options": [
        "बिल्कुल नेईं (0)",
        "कई दिन (1)",
        "अद्धे शा मते दिन (2)",
        "लगभग हर रोज़ (3)"
      ],
      "questions": [
        "कम्में च घट्ट दिलचस्पी जां खुशी महसूस करना",
        "उदास, निराश जां हताश महसूस करना",
        "नींदर औने च मुश्किल जां मता सौना",
        "थकावट जां घट्ट ताकत महसूस करना",
        "भुक्ख घट्ट लगना जां मता खाना",
        "अपने बारे च माड़ा महसूस करना जां खुद गी नाकाम समझना",
        "अखबार पढ़ने जां टीवी दिक्खने च ध्यान न लगना",
        "होरें गी दिस्सै इन्ना मट्ठा चलना/बोलना जां मते बेचैन होइयै घुम्मना",
        "मरना चंगा जां अपने आप गी नुकसान पजाने दे विचार औना"
      ],
      "bands": [
        {
          "label": "घट्ट जां कोई नेईं (0–4)",
          "advice": "लक्षण बहुत घट्ट न। नियमित आराम ते चंगा खाना जारी रक्खो।"
        },
        {
          "label": "हल्की उदासी (5–9)",
          "advice": "हल्के लक्षण न। सैर ते परिवार कन्नै गल्लबात मदद करग।"
        },
        {
          "label": "दरमियानी उदासी (10–14)",
          "advice": "दरमियाने लक्षण न। डाक्टर जां Tele-MANAS (14416) कन्नै संपर्क करो।"
        },
        {
          "label": "दरमियानी-गंभीर उदासी (15–19)",
          "advice": "छिट्टै डाक्टर जां Tele-MANAS 14416 कन्नै संपर्क करो।"
        },
        {
          "label": "गंभीर उदासी (20–27)",
          "advice": "किरपा करियै तुरंत डाक्टरी मदद लैओ ते Tele-MANAS 14416 पर कॉल करो।"
        }
      ]
    },
    "who5": {
      "name": "भलाई सूचकांक (WHO-5)",
      "shortName": "WHO-5 भलाई",
      "badge": "5 सवाल • पिछले 2 हफ्ते",
      "desc": "सकारात्मक ऊर्जा, शांति ते रोज़ दी दिलचस्पी गी मापदा ऐ।",
      "timeframe": "पिछले दो हफ्तें च तुसें हर गल्ल अनुसार किन्ना महसूस कीता, चुनो।",
      "options": [
        "हर बेल्लै (5)",
        "मता बेल्लै (4)",
        "अद्धे शा मता बेल्लै (3)",
        "अद्धे शा घट्ट बेल्लै (2)",
        "किश बेल्लै (1)",
        "कदे नेईं (0)"
      ],
      "questions": [
        "मैं खुश ते चंगे मन कन्नै महसूस कीता ऐ",
        "मैं शांत ते तनाव-मुक्त महसूस कीता ऐ",
        "मैं फुर्तीला ते ऊर्जावान महसूस कीता ऐ",
        "मैं सवेरे तरोताज़ा ते आराम कन्नै उट्ठेआ हां",
        "मेरा रोज़ दा जीवन मेरी पसंद दियां चीज़ें कन्नै भरेआ रेहा ऐ"
      ],
      "bands": [
        {
          "label": "उच्च भलाई (70–100%)",
          "advice": "तुंदी मानसिक भलाई मजबूत ऐ। एह् चंगी आदतां जारी रक्खो।"
        },
        {
          "label": "दरमियानी भलाई (51–69%)",
          "advice": "दरमियानी भलाई। आराम ते गल्लबात लेई समय कड्ढो।"
        },
        {
          "label": "घट्ट भलाई (29–50%)",
          "advice": "50% जां घट्ट स्कोर घट्ट भलाई दस्सदा ऐ। PHQ-9 जाँच करो ते Tele-MANAS (14416) पर कॉल करो।"
        },
        {
          "label": "बहुत घट्ट भलाई (0–28%)",
          "advice": "किरपा करियै डाक्टर जां Tele-MANAS 14416 (मुफ्त, 24×7) पर संपर्क करो।"
        }
      ]
    },
    "k10": {
      "name": "मानसिक तनाव (K10)",
      "shortName": "K10 तनाव",
      "badge": "10 सवाल • पिछले 30 दिन",
      "desc": "पिछले म्हीने दी थकावट, घबराहट ते मानसिक दबाव दा जायज़ा लैंदा ऐ।",
      "timeframe": "पिछले 30 दिनें च, तुसें किन्नी बारी महसूस कीता के तुस...",
      "options": [
        "कदे नेईं (1)",
        "थोड़ा समय (2)",
        "किश समय (3)",
        "मता समय (4)",
        "हर बेल्लै (5)"
      ],
      "questions": [
        "...बिना किसे कारण थक्के हे?",
        "...घबराए हे?",
        "...इन्ने घबराए के किश बी शांत नेईं करी सकेआ?",
        "...निराश हे?",
        "...बेचैन जां अस्थिर हे?",
        "...इन्ने बेचैन के टिकियै बैह् नेईं सके?",
        "...उदास हे?",
        "...हर कम्म करने च मता जोर लगदा हा?",
        "...इन्ने दुखी के किश बी खुश नेईं करी सकेआ?",
        "...अपने आप गी बेकार समझदे हे?"
      ],
      "bands": [
        {
          "label": "घट्ट तनाव — ठीक (10–19)",
          "advice": "तनाव घट्ट ऐ। कम्म ते जीवन दा संतुलन बनाई रक्खो।"
        },
        {
          "label": "हल्का तनाव (20–24)",
          "advice": "हल्का तनाव ऐ। नींदर ते आराम पर ध्यान देओ।"
        },
        {
          "label": "दरमियाना तनाव (25–29)",
          "advice": "दरमियाना तनाव ऐ। डाक्टर जां Tele-MANAS (14416) कन्नै गल्ल करो।"
        },
        {
          "label": "गंभीर तनाव (30–50)",
          "advice": "गंभीर तनाव ऐ। किरपा करियै तुरंत मदद लैओ जां Tele-MANAS 14416 पर कॉल करो।"
        }
      ]
    }
  },
  "brx": {
    "ui": {
      "govTop": "भारत सरकार • सावस्रि आरो नखर कल्याण मन्त्रालय",
      "langLabel": "राव",
      "dayLabel": "सान",
      "nightLabel": "हर",
      "headerTitle": "फालांगियारि सावस्रि बिफान",
      "headerSub": "AIIHPH, कोलकाता • सावस्रि आरो नखर कल्याण मन्त्रालय, भारत सरकार",
      "backPortal": "लेब पर्टल",
      "backBanner": "दिस्प्ले बेनार",
      "footerText": "<strong>AI OHS इनोभेसन लेब</strong> — मावफुंगिया गोसोआरि सावस्रि नायबिजिरनाय • AIIH&amp;PH कोलकाता (MoHFW) आरो RLI कोलकाता (DGOSH, MoLE), भारत सरकार",
      "crisisTitle": "नोंथाङा जेंनायाव दङ ना गावखौनो खहा खालामनो सानदों?",
      "crisisDesc": "सावस्रि आरो नखर कल्याण मन्त्रालयजों भारतनाङै बेसेन नाङि, गुप्त, 24×7 गोसोआरि सावस्रि मदद।",
      "crisisCallBtn": "दा मदद ला — Tele-MANAS 14416 आव कल खालाम (बेसेन नाङि, 24×7)",
      "crisisWebBtn": "Tele-MANAS पर्टलाव थां",
      "heroKicker": "मावफुंगिया गोसोआरि सावस्रि आरो मोजां थानाय • गुप्त नायबिजिरनाय",
      "heroTitle": "मावफुंगिया गोसोआरि सावस्रि नायबिजिरनाय",
      "heroSubtitle": "ब्रै गनायजानाय नायबिजिरनाय आदबजों गावनि साननाय-हनाय, गोसोनि थासारि, सानफ्रोमबो मोजां थानाय आरो तनावखौ नायबिजिर।",
      "privacyBadge": "100% गुप्त — नोंथांनि फिननाया नोंथांनि डिभाइसआवनो थायो",
      "snapshotTitle": "नोंथांनि गोसोआरि सावस्रि नायबिजिरनाय थासारि",
      "completedLabel": "जोबबाय",
      "notStartedLabel": "जागायनो थियारि",
      "takeCheckBtn": "नायबिजिरनाय जागाय",
      "retakeBtn": "फिन नायबिजिर",
      "submitBtn": "आंनि फिथाइ नाय",
      "resetBtn": "फिननाय हुखुमोर",
      "printBtn": "प्रिन्ट / सुंद' फोरमायथि दोन",
      "answeredOf": "फिननाय होबाय",
      "unansweredAlert": "फिथाइ नायनायनि सिगां गासैबो सोंलुफोरनि फिननाय हो।",
      "resultTitle": "नोंथांनि नायबिजिरनाय सुंद' फोरमायथि",
      "scoreLabel": "गासै नम्बर",
      "severityLabel": "नायबिजिरनाय दिन्थि",
      "guidanceLabel": "मददगार उननि आगान",
      "disclaimerTitle": "गोनांथार फोरमायथि",
      "disclaimerText": "बे नायबिजिरनाया गोसो सावस्रि नायबिजिरनायनि मददल', देहायारि फाहामथाइ नङा। अननानै डाक्टरजों रायज्लाय।",
      "item9AlertTitle": "नोंथाङा हारसिङै नङा — थाबैनो मदद मोनगोन",
      "item9AlertDesc": "नोंथाङा गावखौनो खहा खालामनाय साननाय दिन्थिदों। अननानै दासान्द Tele-MANAS 14416 (बेसेन नाङि, 24×7) आव कल खालाम एबा डाक्टरजों रायज्लाय।"
    },
    "gad7": {
      "name": "साननाय-हनाय नायबिजिरनाय (GAD-7)",
      "shortName": "GAD-7 चिंता",
      "badge": "7 सोंलु • थांनाय 2 सप्ताह",
      "desc": "गोसोनि साननाय-हनाय, आलौनाय आरो खामानिनि तनावखौ नायबिजिरो।",
      "timeframe": "थांनाय 2 सप्ताहाव गाहायनि जेंनाफोरजों नोंथाङा बेसेबां खेब आलौदों?",
      "options": [
        "एखेबाबो नङा (0)",
        "माखासे सान (1)",
        "खावसेनि बांसिन सान (2)",
        "सानफ्रोमबो बायदि (3)"
      ],
      "questions": [
        "गिनाय, चिंता एबा गोसो तनाव मोननाय",
        "चिंताखौ लाखिनो एबा सामलायनो हायै",
        "गुबुन गुबुन बाथ्रायाव जोबोद चिंता खालामनाय",
        "जिरायनायाव गोब्राब मोननाय",
        "बेसेबां आलौनाय जायोदि थिकै जिरायनो गोब्राब जायो",
        "गोख्रै रागा जोंनाय एबा खिजानाय",
        "माबा गाज्रि जागोन बायदि गिनाय मोननाय"
      ],
      "bands": [
        {
          "label": "खम चिंता (0–4)",
          "advice": "खम चिंता दङ। मोजां उन्दुनाय आरो खामानियाव एसे जिरायनाय लाखि।"
        },
        {
          "label": "एसे चिंता (5–9)",
          "advice": "एसे चिंता दङ। गोथौ हां लानायनि हुदा खालाम आरो रायज्लाय।"
        },
        {
          "label": "गेजेर चिंता (10–14)",
          "advice": "गेजेर चिंता दङ। डाक्टर एबा Tele-MANAS (14416) आव कल खालाम।"
        },
        {
          "label": "गोब्राब चिंता (15–21)",
          "advice": "गोब्राब चिंता दङ। अननानै थाबैनो डाक्टर एबा Tele-MANAS 14416 नि मदद ला।"
        }
      ]
    },
    "phq9": {
      "name": "दुखु-गोसो नायबिजिरनाय (PHQ-9)",
      "shortName": "PHQ-9 दुखु-गोसो",
      "badge": "9 सोंलु • थांनाय 2 सप्ताह",
      "desc": "गोसो दुखु, गोसो नागिरनाय गैयै, मेंनाय आरो उन्दु-उखै सोलायनायखौ नायो।",
      "timeframe": "थांनाय 2 सप्ताहाव गाहायनि जेंनाफोरजों नोंथाङा बेसेबां खेब आलौदों?",
      "options": [
        "एखेबाबो नङा (0)",
        "माखासे सान (1)",
        "खावसेनि बांसिन सान (2)",
        "सानफ्रोमबो बायदि (3)"
      ],
      "questions": [
        "खामानियाव खम गोसो एबा रंजानाय मोननाय",
        "गोसो दुखु, आसा गैयै एबा निरास मोननाय",
        "उन्दुनो गोब्राब जायो एबा जोबोद बांसिन उन्दुनाय",
        "मेंनाय एबा बोलो खम मोननाय",
        "उखै खम नाङो एबा जोबोद बांसिन जानाय",
        "गावनि सायाव गाज्रि मोननाय एबा फेलें जानाय बायदि मोननाय",
        "खौरां बिलाइ फरायनाय एबा टिभि नायनायाव गोसो होनो गोब्राब मोननाय",
        "गुबुना नुनाय बायदि लासै थांनाय/बुंनाय एबा जोबोद आलौनानै गिदिंनाय",
        "थैनायानो मोजां एबा गावखौनो खहा खालामनाय साननाय फैनाय"
      ],
      "bands": [
        {
          "label": "खम एबा गैयै (0–4)",
          "advice": "लक्षण खम दङ। मोजां जिरायनाय आरो आदार लाखि।"
        },
        {
          "label": "एसे दुखु-गोसो (5–9)",
          "advice": "एसे लक्षण दङ। थाबायनाय आरो नखरजों रायज्लायनाया मदद खालामगोन।"
        },
        {
          "label": "गेजेर दुखु-गोसो (10–14)",
          "advice": "गेजेर लक्षण दङ। डाक्टर एबा Tele-MANAS (14416) जों रायज्लाय।"
        },
        {
          "label": "गेजेर-गोब्राब दुखु-गोसो (15–19)",
          "advice": "थाबैनो डाक्टर एबा Tele-MANAS 14416 जों सोमोन्दो लाखि।"
        },
        {
          "label": "गोब्राब दुखु-गोसो (20–27)",
          "advice": "अननानै थाबैनो फाहामथाइ ला आरो Tele-MANAS 14416 आव कल खालाम।"
        }
      ]
    },
    "who5": {
      "name": "मोजां थानाय स्केल (WHO-5)",
      "shortName": "WHO-5 मोजां थानाय",
      "badge": "5 सोंलु • थांनाय 2 सप्ताह",
      "desc": "मोजां गोसो बोलो, गोजोननाय आरो सानफ्रोमबोनि उत्साहखौ सुङो।",
      "timeframe": "थांनाय नै सप्ताहाव नोंथाङा बेफोर बाथ्रायाव माबोरै मोनदों सायख'।",
      "options": [
        "अरायबो (5)",
        "बांसिन सम (4)",
        "खावसेनि बांसिन सम (3)",
        "खावसेनि खम सम (2)",
        "माखासे सम (1)",
        "माब्लाबाबो नङा (0)"
      ],
      "questions": [
        "आं रंजानाय आरो मोजां गोसोजों मोनदों",
        "आं गोजोननाय आरो तनाव गैयै मोनदों",
        "आं साख्रिया आरो बोलो गोनां मोनदों",
        "आं फुङाव गोदान आरो जिरायनाय मोननानै सिखारदों",
        "आंनि सानफ्रोमबो जिउआ आं मोजां मोननाय बाथ्राफोरजों बुंफबनाय"
      ],
      "bands": [
        {
          "label": "गोजौ मोजां थानाय (70–100%)",
          "advice": "नोंथांनि गोसोआरि मोजां थानाया गोख्रों। बे मोजां हुदाखौ लाखि।"
        },
        {
          "label": "गेजेर मोजां थानाय (51–69%)",
          "advice": "गेजेर मोजां थानाय। जिरायनाय आरो रायज्लायनायनि थाखाय सम बोखां।"
        },
        {
          "label": "खम जाबाय मोजां थानाय (29–50%)",
          "advice": "50% एबा खम स्करआ खम मोजां थानाय दिन्थियो। PHQ-9 नाय आरो Tele-MANAS (14416) आव कल खालाम।"
        },
        {
          "label": "जोबोद खम मोजां थानाय (0–28%)",
          "advice": "अननानै डाक्टर एबा Tele-MANAS 14416 (बेसेन नाङि, 24×7) आव सोमोन्दो लाखि।"
        }
      ]
    },
    "k10": {
      "name": "गोसोआरि जेंना स्केल (K10)",
      "shortName": "K10 तनाव",
      "badge": "10 सोंलु • थांनाय 30 सान",
      "desc": "थांनाय दानानि मेंनाय, गिनाय आरो गोसोआरि दबाबखौ नायो।",
      "timeframe": "थांनाय 30 सानाव, नोंथाङा बेसेबां खेब मोनदोंदि नोंथाङा...",
      "options": [
        "माब्लाबाबो नङा (1)",
        "एसे सम (2)",
        "माखासे सम (3)",
        "बांसिन सम (4)",
        "अरायबो (5)"
      ],
      "questions": [
        "...जेबो जाहोन गैयाबालानो मेंदोंमोन?",
        "...गिदोंमोन एबा आलौदोंमोन?",
        "...बेसेबां आलौदोंमोनदि जेबो गोजोन होनो हायाखैमोन?",
        "...आसा गैयै मोनदोंमोन?",
        "...आलौनाय एबा थिर गैयै मोनदोंमोन?",
        "...बेसेबां आलौदोंमोनदि थिकै जिरायनो हायाखैमोन?",
        "...दुखु-गोसो मोनदोंमोन?",
        "...गासै खामानियानो जोबोद गोब्राब मोनदोंमोन?",
        "...बेसेबां दुखु मोनदोंमोनदि जेबो रंजा होनो हायाखैमोन?",
        "...गावखौनो बेकार सानदोंमोन?"
      ],
      "bands": [
        {
          "label": "खम तनाव — मोजां (10–19)",
          "advice": "गोसोआरि तनाव खम दङ। खामानि आरो जिउनि समानथाइ लाखि।"
        },
        {
          "label": "एसे गोसोआरि तनाव (20–24)",
          "advice": "एसे तनाव दङ। उन्दुनाय आरो जिरायनायाव गोसो हो।"
        },
        {
          "label": "गेजेर गोसोआरि तनाव (25–29)",
          "advice": "गेजेर तनाव दङ। डाक्टर एबा Tele-MANAS (14416) जों रायज्लाय।"
        },
        {
          "label": "गोब्राब गोसोआरि तनाव (30–50)",
          "advice": "गोब्राब तनाव दङ। अननानै थाबैनो मदद ला एबा Tele-MANAS 14416 आव कल खालाम।"
        }
      ]
    }
  },
  "bn": {
    "ui": {
      "govTop": "ভারত সরকার • স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রক",
      "langLabel": "ভাষা",
      "dayLabel": "দিন",
      "nightLabel": "রাত",
      "headerTitle": "পেশাগত স্বাস্থ্য বিভাগ",
      "headerSub": "AIIHPH, কলকাতা • স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রক, ভারত সরকার",
      "backPortal": "ল্যাব পোর্টাল",
      "backBanner": "ডিসপ্লে ব্যানার",
      "footerText": "<strong>AI OHS ইনোভেশন ল্যাব</strong> — কর্মীদের মানসিক স্বাস্থ্য স্ব-মূল্যায়ন • AIIH&amp;PH কলকাতা (MoHFW) ও RLI কলকাতা (DGOSH, MoLE), ভারত সরকার",
      "crisisTitle": "আপনি কি সংকটে আছেন বা নিজেকে ক্ষতি করার কথা ভাবছেন?",
      "crisisDesc": "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রকের মাধ্যমে সারা ভারতে বিনামূল্যে, গোপনীয়, 24×7 মানসিক স্বাস্থ্য সহায়তা।",
      "crisisCallBtn": "এখনই সাহায্য নিন — Tele-MANAS 14416-এ কল করুন (বিনামূল্যে, 24×7)",
      "crisisWebBtn": "Tele-MANAS পোর্টালে যান",
      "heroKicker": "কর্মীদের মানসিক স্বাস্থ্য ও কল্যাণ • গোপনীয় স্ব-পরীক্ষা",
      "heroTitle": "কর্মীদের মানসিক স্বাস্থ্য স্ব-পরীক্ষা",
      "heroSubtitle": "চারটি আন্তর্জাতিকভাবে স্বীকৃত পরীক্ষার মাধ্যমে আপনার উদ্বেগ, মন-মেজাজ, দৈনন্দিন সুস্থতা এবং মানসিক চাপের গোপনীয় মূল্যায়ন করুন।",
      "privacyBadge": "100% ব্যক্তিগত — আপনার উত্তর শুধুমাত্র আপনার ডিভাইসেই থাকে",
      "snapshotTitle": "আপনার মানসিক স্বাস্থ্য পরীক্ষার অবস্থা",
      "completedLabel": "সম্পন্ন",
      "notStartedLabel": "শুরু করার জন্য প্রস্তুত",
      "takeCheckBtn": "স্ব-পরীক্ষা শুরু করুন",
      "retakeBtn": "পুনরায় পরীক্ষা করুন",
      "submitBtn": "আমার ফলাফল দেখুন",
      "resetBtn": "উত্তর মুছুন",
      "printBtn": "প্রিন্ট / সারাংশ সংরক্ষণ",
      "answeredOf": "উত্তর দেওয়া হয়েছে",
      "unansweredAlert": "ফলাফল দেখার আগে অনুগ্রহ করে সব প্রশ্নের উত্তর দিন।",
      "resultTitle": "আপনার স্ব-পরীক্ষার সারাংশ",
      "scoreLabel": "মোট স্কোর",
      "severityLabel": "স্ক্রিনিং নির্দেশিকা",
      "guidanceLabel": "সহায়ক পরবর্তী পদক্ষেপ",
      "disclaimerTitle": "গুরুত্বপূর্ণ নির্দেশিকা",
      "disclaimerText": "এই স্ব-পরীক্ষাগুলি শুধুমাত্র প্রাথমিক সচেতনতা ও স্ক্রিনিংয়ের জন্য, চিকিৎসা নির্ণয় নয়। অনুগ্রহ করে চিকিৎসক বা পরামর্শদাতার পরামর্শ নিন।",
      "item9AlertTitle": "আপনি একা নন — তাৎক্ষণিক সহায়তা উপলব্ধ",
      "item9AlertDesc": "আপনি নিজেকে ক্ষতি করার বা মৃত্যুর চিন্তা প্রকাশ করেছেন। অনুগ্রহ করে এখনই Tele-MANAS 14416 (বিনামূল্যে, 24×7)-এ কল করুন বা বিশ্বস্ত কারও অথবা চিকিৎসকের সাথে কথা বলুন।"
    },
    "gad7": {
      "name": "উদ্বেগ পরীক্ষা (GAD-7)",
      "shortName": "GAD-7 উদ্বেগ",
      "badge": "7টি প্রশ্ন • গত 2 সপ্তাহ",
      "desc": "সাধারণ উদ্বেগ, অস্থিরতা, অতিরিক্ত দুশ্চিন্তা এবং কর্মক্ষেত্রের মানসিক চাপ যাচাই করে।",
      "timeframe": "গত 2 সপ্তাহে নিচের সমস্যাগুলি আপনাকে কতবার বিরক্ত করেছে?",
      "options": [
        "একদমই নয় (0)",
        "কয়েকদিন (1)",
        "অর্ধেকের বেশি দিন (2)",
        "প্রায় প্রতিদিন (3)"
      ],
      "questions": [
        "ঘাবড়ে যাওয়া, উদ্বিগ্ন বা অস্থির বোধ করা",
        "দুশ্চিন্তা থামাতে বা নিয়ন্ত্রণ করতে না পারা",
        "বিভিন্ন বিষয়ে অতিরিক্ত দুশ্চিন্তা করা",
        "বিশ্রাম নিতে বা শান্ত হতে অসুবিধা হওয়া",
        "এতটাই অস্থির থাকা যে স্থির হয়ে বসে থাকা কঠিন হয়",
        "সহজেই বিরক্ত বা খিটখিটে হয়ে যাওয়া",
        "ভয় পাওয়া যেন কোনো খারাপ কিছু ঘটতে চলেছে"
      ],
      "bands": [
        {
          "label": "ন্যূনতম উদ্বেগ (0–4)",
          "advice": "উদ্বেগের লক্ষণ ন্যূনতম। নিয়মিত ঘুম ও কাজের ফাঁকে ছোট বিরতি বজায় রাখুন।"
        },
        {
          "label": "হালকা উদ্বেগ (5–9)",
          "advice": "হালকা উদ্বেগ রয়েছে। গভীর শ্বাসের অনুশীলন করুন এবং কাজের চাপ নিয়ে কথা বলুন।"
        },
        {
          "label": "মাঝারি উদ্বেগ (10–14)",
          "advice": "মাঝারি উদ্বেগ নির্দেশিত। চিকিৎসকের পরামর্শ নিন বা Tele-MANAS (14416)-এ কল করুন।"
        },
        {
          "label": "তীব্র উদ্বেগ (15–21)",
          "advice": "তীব্র উদ্বেগ রয়েছে। অনুগ্রহ করে দ্রুত চিকিৎসা সহায়তা নিন বা Tele-MANAS 14416-এ কল করুন।"
        }
      ]
    },
    "phq9": {
      "name": "বিষণ্ণতা পরীক্ষা (PHQ-9)",
      "shortName": "PHQ-9 বিষণ্ণতা",
      "badge": "9টি প্রশ্ন • গত 2 সপ্তাহ",
      "desc": "মন খারাপ, আগ্রহের অভাব, ক্লান্তি এবং ঘুম বা ক্ষুধার পরিবর্তন যাচাই করে।",
      "timeframe": "গত 2 সপ্তাহে নিচের যেকোনো সমস্যায় আপনি কতবার ভুগেছেন?",
      "options": [
        "একদমই নয় (0)",
        "কয়েকদিন (1)",
        "অর্ধেকের বেশি দিন (2)",
        "প্রায় প্রতিদিন (3)"
      ],
      "questions": [
        "কাজকর্মে খুব কম আগ্রহ বা আনন্দ পাওয়া",
        "মনমরা, বিষণ্ণ বা হতাশ বোধ করা",
        "ঘুম আসতে বা ঘুম ধরে রাখতে সমস্যা হওয়া, অথবা অতিরিক্ত ঘুমানো",
        "ক্লান্ত বোধ করা বা শরীরে শক্তি কম থাকা",
        "ক্ষুধা কমে যাওয়া বা অতিরিক্ত খাওয়া",
        "নিজের সম্পর্কে খারাপ ভাবা — বা নিজেকে ব্যর্থ মনে হওয়া",
        "খবরের কাগজ পড়া বা টিভি দেখার মতো কাজে মনোযোগ দিতে অসুবিধা",
        "অন্যদের চোখে পড়ার মতো ধীরগতিতে চলা বা কথা বলা, অথবা অতিরিক্ত অস্থির হয়ে ঘোরাঘুরি করা",
        "মনে হওয়া যে মরে যাওয়াই ভালো, বা নিজের ক্ষতি করার চিন্তা আসা"
      ],
      "bands": [
        {
          "label": "ন্যূনতম বা নেই (0–4)",
          "advice": "লক্ষণ ন্যূনতম। সুষম খাদ্য এবং নিয়মিত বিশ্রাম বজায় রাখুন।"
        },
        {
          "label": "হালকা বিষণ্ণতা (5–9)",
          "advice": "হালকা লক্ষণ রয়েছে। হাঁটাহাঁটি এবং পরিবারের সাথে কথা বলা উপকারী হতে পারে।"
        },
        {
          "label": "মাঝারি বিষণ্ণতা (10–14)",
          "advice": "মাঝারি লক্ষণ রয়েছে। চিকিৎসকের পরামর্শ বা Tele-MANAS (14416) সহায়তা নিন।"
        },
        {
          "label": "মাঝারি-তীব্র বিষণ্ণতা (15–19)",
          "advice": "দ্রুত চিকিৎসক বা মানসিক স্বাস্থ্য বিশেষজ্ঞের সাথে যোগাযোগ করুন বা Tele-MANAS 14416-এ কল করুন।"
        },
        {
          "label": "তীব্র বিষণ্ণতা (20–27)",
          "advice": "অনুগ্রহ করে অবিলম্বে চিকিৎসা সহায়তা নিন এবং Tele-MANAS 14416-এ কল করুন।"
        }
      ]
    },
    "who5": {
      "name": "সুস্থতা সূচক (WHO-5)",
      "shortName": "WHO-5 সুস্থতা",
      "badge": "5টি প্রশ্ন • গত 2 সপ্তাহ",
      "desc": "ইতিবাচক মানসিক শক্তি, প্রশান্তি, সতেজ ঘুম এবং দৈনন্দিন আগ্রহ পরিমাপ করে।",
      "timeframe": "গত দুই সপ্তাহে নিচের প্রতিটি বিবৃতির ক্ষেত্রে আপনার অনুভূতি কেমন ছিল তা নির্বাচন করুন।",
      "options": [
        "সব সময় (5)",
        "অধিকাংশ সময় (4)",
        "অর্ধেকের বেশি সময় (3)",
        "অর্ধেকের কম সময় (2)",
        "কিছু সময় (1)",
        "কখনোই নয় (0)"
      ],
      "questions": [
        "আমি আনন্দিত ও ফুরফুরে মেজাজে ছিলাম",
        "আমি শান্ত ও চাপমুক্ত অনুভব করেছি",
        "আমি কর্মক্ষম ও উদ্যমী অনুভব করেছি",
        "সকালে সতেজ ও বিশ্রামপ্রাপ্ত হয়ে ঘুম থেকে উঠেছি",
        "আমার দৈনন্দিন জীবন আমার পছন্দের বিষয়গুলোতে পরিপূর্ণ ছিল"
      ],
      "bands": [
        {
          "label": "উচ্চ সুস্থতা (70–100%)",
          "advice": "আপনার মানসিক সুস্থতা চমৎকার। এই ভালো অভ্যাসগুলো বজায় রাখুন।"
        },
        {
          "label": "মাঝারি সুস্থতা (51–69%)",
          "advice": "মাঝারি সুস্থতা। বিশ্রাম ও প্রিয়জনদের সাথে কথাবার্তার জন্য সময় বের করুন।"
        },
        {
          "label": "হ্রাসপ্রাপ্ত সুস্থতা (29–50%)",
          "advice": "50% বা কম স্কোর হ্রাসপ্রাপ্ত সুস্থতা নির্দেশ করে। PHQ-9 পরীক্ষা করুন এবং Tele-MANAS (14416)-এ কথা বলুন।"
        },
        {
          "label": "নিম্ন সুস্থতা (0–28%)",
          "advice": "অনুগ্রহ করে চিকিৎসক বা Tele-MANAS 14416 (বিনামূল্যে, 24×7)-এ যোগাযোগ করুন।"
        }
      ]
    },
    "k10": {
      "name": "মানসিক কষ্ট সূচক (K10)",
      "shortName": "K10 মানসিক চাপ",
      "badge": "10টি প্রশ্ন • গত 30 দিন",
      "desc": "গত এক মাসের অবসাদ, অস্থিরতা, হতাশা এবং সামগ্রিক মানসিক চাপ মূল্যায়ন করে।",
      "timeframe": "গত 30 দিনে আপনি কতবার অনুভব করেছেন যে আপনি...",
      "options": [
        "কখনোই নয় (1)",
        "অল্প সময় (2)",
        "কিছু সময় (3)",
        "অধিকাংশ সময় (4)",
        "সব সময় (5)"
      ],
      "questions": [
        "...কোনো কারণ ছাড়াই ক্লান্ত ছিলেন?",
        "...উদ্বিগ্ন বা নার্ভাস ছিলেন?",
        "...এতটাই নার্ভাস ছিলেন যে কোনো কিছুতেই শান্ত হতে পারছিলেন না?",
        "...হতাশ বোধ করছিলেন?",
        "...অস্থির বা ছটফটে ছিলেন?",
        "...এতটাই অস্থির ছিলেন যে স্থির হয়ে বসতে পারছিলেন না?",
        "...বিষণ্ণ ছিলেন?",
        "...মনে হচ্ছিল সব কাজই খুব কষ্টসাধ্য?",
        "...এতটাই দুঃখিত ছিলেন যে কোনো কিছুই আপনাকে আনন্দ দিতে পারছিল না?",
        "...নিজেকে মূল্যহীন মনে করছিলেন?"
      ],
      "bands": [
        {
          "label": "কম চাপ — সুস্থ (10–19)",
          "advice": "মানসিক চাপ কম আছে। কাজ ও ব্যক্তিগত জীবনের ভারসাম্য বজায় রাখুন।"
        },
        {
          "label": "হালকা মানসিক চাপ (20–24)",
          "advice": "হালকা চাপ রয়েছে। পর্যাপ্ত ঘুম ও কাজের মাঝে বিশ্রাম নিন।"
        },
        {
          "label": "মাঝারি মানসিক চাপ (25–29)",
          "advice": "মাঝারি চাপ রয়েছে। চিকিৎসক বা Tele-MANAS (14416)-এর পরামর্শ নিন।"
        },
        {
          "label": "তীব্র মানসিক চাপ (30–50)",
          "advice": "তীব্র মানসিক চাপ রয়েছে। অনুগ্রহ করে দ্রুত সহায়তা নিন বা Tele-MANAS 14416-এ কল করুন।"
        }
      ]
    }
  },
  "as": {
    "ui": {
      "govTop": "ভাৰত চৰকাৰ • স্বাস্থ্য আৰু পৰিয়াল কল্যাণ মন্ত্ৰালয়",
      "langLabel": "ভাষা",
      "dayLabel": "দিন",
      "nightLabel": "ৰাতি",
      "headerTitle": "বৃত্তিগত স্বাস্থ্য বিভাগ",
      "headerSub": "AIIHPH, কলকাতা • স্বাস্থ্য আৰু পৰিয়াল কল্যাণ মন্ত্ৰালয়, ভাৰত চৰকাৰ",
      "backPortal": "লেব প'ৰ্টেল",
      "backBanner": "ডিছপ্লে বেনাৰ",
      "footerText": "<strong>AI OHS ইনোভেশ্যন লেব</strong> — শ্ৰমিকৰ মানসিক স্বাস্থ্য স্ব-পৰীক্ষা • AIIH&amp;PH কলকাতা (MoHFW) আৰু RLI কলকাতা (DGOSH, MoLE), ভাৰত চৰকাৰ",
      "crisisTitle": "আপুনি সংকটত আছে নেকি বা নিজকে ক্ষতি কৰাৰ কথা ভাবিছে নেকি?",
      "crisisDesc": "স্বাস্থ্য আৰু পৰিয়াল কল্যাণ মন্ত্ৰালয়ৰ দ্বাৰা সমগ্ৰ ভাৰতত বিনামূলীয়া, গোপনীয়, 24×7 মানসিক স্বাস্থ্য সহায়।",
      "crisisCallBtn": "এতিয়াই সহায় লওক — Tele-MANAS 14416-ত কল কৰক (বিনামূলীয়া, 24×7)",
      "crisisWebBtn": "Tele-MANAS প'ৰ্টেললৈ যাওক",
      "heroKicker": "শ্ৰমিকৰ মানসিক স্বাস্থ্য আৰু কল্যাণ • গোপনীয় স্ব-পৰীক্ষা",
      "heroTitle": "শ্ৰমিকৰ মানসিক স্বাস্থ্য স্ব-পৰীক্ষা",
      "heroSubtitle": "চাৰিটা মান্য পৰীক্ষণ সঁজুলিৰ জৰিয়তে আপোনাৰ উদ্বেগ, মনৰ অৱস্থা, দৈনন্দিন সুস্থতা আৰু মানসিক চাপৰ গোপনীয় মূল্যায়ন কৰক।",
      "privacyBadge": "100% ব্যক্তিগত — আপোনাৰ উত্তৰ কেৱল আপোনাৰ ডিভাইচতে থাকে",
      "snapshotTitle": "আপোনাৰ মানসিক স্বাস্থ্য পৰীক্ষাৰ অৱস্থা",
      "completedLabel": "সম্পূৰ্ণ",
      "notStartedLabel": "আৰম্ভ কৰিবলৈ সাজু",
      "takeCheckBtn": "স্ব-পৰীক্ষা আৰম্ভ কৰক",
      "retakeBtn": "পুনৰ পৰীক্ষা কৰক",
      "submitBtn": "মোৰ ফলাফল চাওক",
      "resetBtn": "উত্তৰ মচি পেলাওক",
      "printBtn": "প্ৰিণ্ট / সাৰাংশ সংৰক্ষণ",
      "answeredOf": "উত্তৰ দিয়া হৈছে",
      "unansweredAlert": "ফলাফল চোৱাৰ আগতে অনুগ্ৰহ কৰি সকলো প্ৰশ্নৰ উত্তৰ দিয়ক।",
      "resultTitle": "আপোনাৰ স্ব-পৰীক্ষাৰ সাৰাংশ",
      "scoreLabel": "মুঠ নম্বৰ",
      "severityLabel": "স্ক্ৰীণিং ইংগিত",
      "guidanceLabel": "সহায়ক পৰৱৰ্তী পদক্ষেপ",
      "disclaimerTitle": "গুৰুত্বপূৰ্ণ জাননী",
      "disclaimerText": "এই স্ব-পৰীক্ষাবোৰ কেৱল প্ৰাথমিক অৱগতিৰ বাবে, চিকিৎসা নিৰ্ণয় নহয়। অনুগ্ৰহ কৰি চিকিৎসক বা পৰামৰ্শদাতাৰ পৰামৰ্শ লওক।",
      "item9AlertTitle": "আপুনি অকলশৰীয়া নহয় — তাৎক্ষণিক সহায় উপলব্ধ",
      "item9AlertDesc": "আপুনি নিজকে ক্ষতি কৰাৰ চিন্তা ব্যক্ত কৰিছে। অনুগ্ৰহ কৰি এতিয়াই Tele-MANAS 14416 (বিনামূলীয়া, 24×7)-ত কল কৰক বা চিকিৎসকৰ সৈতে কথা পাতক।"
    },
    "gad7": {
      "name": "উদ্বেগ পৰীক্ষা (GAD-7)",
      "shortName": "GAD-7 উদ্বেগ",
      "badge": "7 টা প্ৰশ্ন • যোৱা 2 সপ্তাহ",
      "desc": "সাধাৰণ উদ্বেগ, অস্থিৰতা আৰু কৰ্মক্ষেত্ৰৰ চাপ পৰীক্ষা কৰে।",
      "timeframe": "যোৱা 2 সপ্তাহত তলৰ সমস্যাবোৰে আপোনাক কিমানবাৰ আমনি কৰিছে?",
      "options": [
        "একেবাৰে নহয় (0)",
        "কিছু দিন (1)",
        "আধাতকৈ বেছি দিন (2)",
        "প্ৰায় প্ৰতিদিনে (3)"
      ],
      "questions": [
        "অস্থিৰ, চিন্তিত বা মানসিক চাপ অনুভৱ কৰা",
        "চিন্তা বন্ধ বা নিয়ন্ত্ৰণ কৰিব নোৱাৰা",
        "বিভিন্ন কথাক লৈ অত্যধিক চিন্তা কৰা",
        "জিৰণি ল'বলৈ অসুবিধা হোৱা",
        "ইমানেই অস্থিৰ হোৱা যে স্থিৰ হৈ বহি থকা কঠিন হয়",
        "সহজতে খিংখিঙীয়া বা খং উঠা",
        "কিবা বেয়া ঘটিব যেন ভয় লগা"
      ],
      "bands": [
        {
          "label": "ন্যূনতম উদ্বেগ (0–4)",
          "advice": "উদ্বেগ ন্যূনতম। নিয়মীয়া টোপনি আৰু কামৰ মাজত সৰু জিৰণি বজাই ৰাখক।"
        },
        {
          "label": "সামান্য উদ্বেগ (5–9)",
          "advice": "সামান্য উদ্বেগ আছে। দীঘলীয়া উশাহ-নিশাহৰ অভ্যাস কৰক।"
        },
        {
          "label": "মজলীয়া উদ্বেগ (10–14)",
          "advice": "মজলীয়া উদ্বেগ আছে। চিকিৎসক বা Tele-MANAS (14416)-ত যোগাযোগ কৰক।"
        },
        {
          "label": "তীব্ৰ উদ্বেগ (15–21)",
          "advice": "তীব্ৰ উদ্বেগ আছে। অনুগ্ৰহ কৰি শীঘ্ৰে চিকিৎসা সহায় বা Tele-MANAS 14416 লওক।"
        }
      ]
    },
    "phq9": {
      "name": "বিষণ্ণতা পৰীক্ষা (PHQ-9)",
      "shortName": "PHQ-9 বিষণ্ণতা",
      "badge": "9 টা প্ৰশ্ন • যোৱা 2 সপ্তাহ",
      "desc": "মন বেয়া, আগ্ৰহহীনতা, ভাগৰ আৰু টোপনি/ভোকৰ পৰিৱৰ্তন পৰীক্ষা কৰে।",
      "timeframe": "যোৱা 2 সপ্তাহত তলৰ সমস্যাবোৰে আপোনাক কিমানবাৰ আমনি কৰিছে?",
      "options": [
        "একেবাৰে নহয় (0)",
        "কিছু দিন (1)",
        "আধাতকৈ বেছি দিন (2)",
        "প্ৰায় প্ৰতিদিনে (3)"
      ],
      "questions": [
        "কাম-কাজত কম আগ্ৰহ বা আনন্দ পোৱা",
        "মন বেয়া, বিষণ্ণ বা নিৰাশ অনুভৱ কৰা",
        "টোপনি নহা বা অত্যধিক শোৱা",
        "ভাগৰুৱা বা কম শক্তি অনুভৱ কৰা",
        "ভোক নলগা বা বেছিকৈ খোৱা",
        "নিজৰ বিষয়ে বেয়া ভবা বা নিজকে বিফল বুলি ভবা",
        "বাতৰিকাকত পঢ়া বা টিভি চোৱাত মনোযোগ দিব নোৱাৰা",
        "আনে লক্ষ্য কৰাকৈ লাহে লাহে চলা/কথা কোৱা বা অত্যধিক অস্থিৰ হৈ ঘূৰি ফুৰা",
        "মৰি যোৱাই ভাল বা নিজকে ক্ষতি কৰাৰ চিন্তা অহা"
      ],
      "bands": [
        {
          "label": "ন্যূনতম বা নাই (0–4)",
          "advice": "লক্ষণ ন্যূনতম। সুষম আহাৰ আৰু পৰ্যাপ্ত জিৰণি বজাই ৰাখক।"
        },
        {
          "label": "সামান্য বিষণ্ণতা (5–9)",
          "advice": "সামান্য লক্ষণ আছে। খোজ কঢ়া আৰু পৰিয়ালৰ সৈতে কথা পতা সহায়কাৰী হ'ব।"
        },
        {
          "label": "মজলীয়া বিষণ্ণতা (10–14)",
          "advice": "মজলীয়া লক্ষণ আছে। চিকিৎসক বা Tele-MANAS (14416)-ৰ সৈতে কথা পাতক।"
        },
        {
          "label": "মজলীয়া-তীব্ৰ বিষণ্ণতা (15–19)",
          "advice": "শীঘ্ৰে চিকিৎসক বা Tele-MANAS 14416-ৰ সৈতে যোগাযোগ কৰক।"
        },
        {
          "label": "তীব্ৰ বিষণ্ণতা (20–27)",
          "advice": "অনুগ্ৰহ কৰি তৎক্ষণাত চিকিৎসা সহায় লওক আৰু Tele-MANAS 14416-ত কল কৰক।"
        }
      ]
    },
    "who5": {
      "name": "সুস্থতা সূচকাংক (WHO-5)",
      "shortName": "WHO-5 সুস্থতা",
      "badge": "5 টা প্ৰশ্ন • যোৱা 2 সপ্তাহ",
      "desc": "ইতিবাচক মানসিক শক্তি, শান্তি আৰু দৈনন্দিন আগ্ৰহ জোখে।",
      "timeframe": "যোৱা দুসপ্তাহত আপুনি প্ৰতিটো উক্তি অনুসৰি কেনে অনুভৱ কৰিছিল বাছনি কৰক।",
      "options": [
        "সকলো সময়তে (5)",
        "বেছিভাগ সময় (4)",
        "আধাতকৈ বেছি সময় (3)",
        "আধাতকৈ কম সময় (2)",
        "কিছু সময় (1)",
        "কেতিয়াও নহয় (0)"
      ],
      "questions": [
        "মই আনন্দিত আৰু ভাল মনত আছিলোঁ",
        "মই শান্ত আৰু চাপমুক্ত অনুভৱ কৰিছিলোঁ",
        "মই সক্ৰিয় আৰু শক্তিশালী অনুভৱ কৰিছিলোঁ",
        "মই ৰাতিপুৱা সতেজ আৰু জিৰণি অনুভৱ কৰি সাৰ পাইছিলোঁ",
        "মোৰ দৈনন্দিন জীৱন মোৰ আগ্ৰহৰ বিষয়েৰে ভৰা আছিল"
      ],
      "bands": [
        {
          "label": "উচ্চ সুস্থতা (70–100%)",
          "advice": "আপোনাৰ মানসিক সুস্থতা শক্তিশালী। এই ভাল অভ্যাসসমূহ বজাই ৰাখক।"
        },
        {
          "label": "মজলীয়া সুস্থতা (51–69%)",
          "advice": "মজলীয়া সুস্থতা। জিৰণি আৰু কথা-বতৰাৰ বাবে সময় উলিয়াওক।"
        },
        {
          "label": "হ্ৰাস পোৱা সুস্থতা (29–50%)",
          "advice": "50% বা কম নম্বৰে কম সুস্থতা সূচায়। PHQ-9 পৰীক্ষা কৰক আৰু Tele-MANAS (14416)-ত কল কৰক।"
        },
        {
          "label": "নিম্ন সুস্থতা (0–28%)",
          "advice": "অনুগ্ৰহ কৰি চিকিৎসক বা Tele-MANAS 14416 (বিনামূলীয়া, 24×7)-ত যোগাযোগ কৰক।"
        }
      ]
    },
    "k10": {
      "name": "মানসিক কষ্ট স্কেল (K10)",
      "shortName": "K10 মানসিক চাপ",
      "badge": "10 টা প্ৰশ্ন • যোৱা 30 দিন",
      "desc": "যোৱা মাহৰ ভাগৰ, অস্থিৰতা আৰু মানসিক হেঁচা মূল্যায়ন কৰে।",
      "timeframe": "যোৱা 30 দিনত আপুনি কিমানবাৰ অনুভৱ কৰিছিল যে আপুনি...",
      "options": [
        "কেতিয়াও নহয় (1)",
        "অলপ সময় (2)",
        "কিছু সময় (3)",
        "বেছিভাগ সময় (4)",
        "সকলো সময়তে (5)"
      ],
      "questions": [
        "...কোনো কাৰণ নোহোৱাকৈ ভাগৰি পৰিছিল?",
        "...ভয় বা উদ্বেগ অনুভৱ কৰিছিল?",
        "...ইমানেই অস্থিৰ আছিল যে একোৱেই শান্ত কৰিব পৰা নাছিল?",
        "...নিৰাশ অনুভৱ কৰিছিল?",
        "...অস্থিৰ বা চঞ্চল আছিল?",
        "...ইমানেই অস্থিৰ আছিল যে থিয়/বহি থাকিব পৰা নাছিল?",
        "...বিষণ্ণ অনুভৱ কৰিছিল?",
        "...সকলো কামেই বহুত কষ্টকৰ যেন লাগিছিল?",
        "...ইমানেই দুখী আছিল যে একোৱেই আনন্দ দিব পৰা নাছিল?",
        "...নিজকে মূল্যহীন বুলি ভাবিছিল?"
      ],
      "bands": [
        {
          "label": "কম চাপ — সুস্থ (10–19)",
          "advice": "মানসিক চাপ কম আছে। কাম আৰু জীৱনৰ ভাৰসাম্য ৰাখক।"
        },
        {
          "label": "সামান্য মানসিক চাপ (20–24)",
          "advice": "সামান্য চাপ আছে। পৰ্যাপ্ত টোপনি আৰু জিৰণি লওক।"
        },
        {
          "label": "মজলীয়া মানসিক চাপ (25–29)",
          "advice": "মজলীয়া চাপ আছে। চিকিৎসক বা Tele-MANAS (14416)-ৰ সহায় লওক।"
        },
        {
          "label": "তীব্ৰ মানসিক চাপ (30–50)",
          "advice": "তীব্ৰ চাপ আছে। অনুগ্ৰহ কৰি শীঘ্ৰে সহায় লওক বা Tele-MANAS 14416-ত কল কৰক।"
        }
      ]
    }
  },
  "or": {
    "ui": {
      "govTop": "ଭାରତ ସରକାର • ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ମନ୍ତ୍ରଣାଳୟ",
      "langLabel": "ଭାଷା",
      "dayLabel": "ଦିନ",
      "nightLabel": "ରାତି",
      "headerTitle": "ବୃତ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ବିଭାଗ",
      "headerSub": "AIIHPH, କୋଲକାତା • ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ମନ୍ତ୍ରଣାଳୟ, ଭାରତ ସରକାର",
      "backPortal": "ଲ୍ୟାବ୍ ପୋର୍ଟାଲ୍",
      "backBanner": "ଡିସପ୍ଲେ ବ୍ୟାନର୍",
      "footerText": "<strong>AI OHS ଇନୋଭେସନ୍ ଲ୍ୟାବ୍</strong> — ଶ୍ରମିକ ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ସ୍ୱ-ଯାଞ୍ଚ • AIIH&amp;PH କୋଲକାତା (MoHFW) ଏବଂ RLI କୋଲକାତା (DGOSH, MoLE), ଭାରତ ସରକାର",
      "crisisTitle": "ଆପଣ ସଙ୍କଟରେ ଅଛନ୍ତି କିମ୍ବା ନିଜକୁ କ୍ଷତି ପହଞ୍ଚାଇବାକୁ ଭାବୁଛନ୍ତି କି?",
      "crisisDesc": "ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ମନ୍ତ୍ରଣାଳୟ ଦ୍ୱାରା ସାରା ଭାରତରେ ମାଗଣା, ଗୋପନୀୟ, 24×7 ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟତା।",
      "crisisCallBtn": "ବର୍ତ୍ତମାନ ସାହାଯ୍ୟ ନିଅନ୍ତୁ — Tele-MANAS 14416 କୁ କଲ୍ କରନ୍ତୁ (ମାଗଣା, 24×7)",
      "crisisWebBtn": "Tele-MANAS ପୋର୍ଟାଲ୍ ଦେଖନ୍ତୁ",
      "heroKicker": "ଶ୍ରମିକ ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ଓ କଲ୍ୟାଣ • ଗୋପନୀୟ ସ୍ୱ-ଯାଞ୍ଚ",
      "heroTitle": "ଶ୍ରମିକ ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ସ୍ୱ-ଯାଞ୍ଚ",
      "heroSubtitle": "ଚାରୋଟି ମାନ୍ୟତାପ୍ରାପ୍ତ ଉପକରଣ ମାଧ୍ୟମରେ ଆପଣଙ୍କ ଚିନ୍ତା, ମନୋଭାବ, ଦୈନନ୍ଦିନ ସୁସ୍ଥତା ଏବଂ ଚାପର ଗୋପନୀୟ ଯାଞ୍ଚ କରନ୍ତୁ।",
      "privacyBadge": "100% ବ୍ୟକ୍ତିଗତ — ଆପଣଙ୍କ ଉତ୍ତର କେବଳ ଆପଣଙ୍କ ଡିଭାଇସରେ ରହେ",
      "snapshotTitle": "ଆପଣଙ୍କ ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ ଯାଞ୍ଚ ସ୍ଥିତି",
      "completedLabel": "ସମ୍ପୂର୍ଣ୍ଣ",
      "notStartedLabel": "ଆରମ୍ଭ କରିବାକୁ ପ୍ରସ୍ତୁତ",
      "takeCheckBtn": "ସ୍ୱ-ଯାଞ୍ଚ ଆରମ୍ଭ କରନ୍ତୁ",
      "retakeBtn": "ପୁନଃ ଯାଞ୍ଚ କରନ୍ତୁ",
      "submitBtn": "ମୋର ଫଳାଫଳ ଦେଖନ୍ତୁ",
      "resetBtn": "ଉତ୍ତର ସଫା କରନ୍ତୁ",
      "printBtn": "ପ୍ରିଣ୍ଟ୍ / ସାରାଂଶ ସଞ୍ଚୟ କରନ୍ତୁ",
      "answeredOf": "ଉତ୍ତର ଦିଆଯାଇଛି",
      "unansweredAlert": "ଫଳାଫଳ ଦେଖିବା ପୂର୍ବରୁ ଦୟାକରି ସମସ୍ତ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଅନ୍ତୁ।",
      "resultTitle": "ଆପଣଙ୍କ ସ୍ୱ-ଯାଞ୍ଚ ସାରାଂଶ",
      "scoreLabel": "ମୋଟ ସ୍କୋର",
      "severityLabel": "ସ୍କ୍ରିନିଂ ସଙ୍କେତ",
      "guidanceLabel": "ସହାୟକ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ",
      "disclaimerTitle": "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସୂଚନା",
      "disclaimerText": "ଏହି ସ୍ୱ-ଯାଞ୍ଚ କେବଳ ପ୍ରାଥମିକ ସଚେତନତା ପାଇଁ, ଚିକିତ୍ସା ନିଦାନ ନୁହେଁ। ଦୟାକରି ଡାକ୍ତର କିମ୍ବା ପରାମର୍ଶଦାତାଙ୍କ ସହ ପରାମର୍ଶ କରନ୍ତୁ।",
      "item9AlertTitle": "ଆପଣ ଏକା ନୁହଁନ୍ତି — ତୁରନ୍ତ ସହାୟତା ଉପଲବ୍ଧ",
      "item9AlertDesc": "ଆପଣ ନିଜକୁ କ୍ଷତି ପହଞ୍ଚାଇବାର ଚିନ୍ତା ଦର୍ଶାଇଛନ୍ତି। ଦୟାକରି ତୁରନ୍ତ Tele-MANAS 14416 (ମାଗଣା, 24×7) କୁ କଲ୍ କରନ୍ତୁ କିମ୍ବା ଡାକ୍ତରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ।"
    },
    "gad7": {
      "name": "ଚିନ୍ତା ଯାଞ୍ଚ (GAD-7)",
      "shortName": "GAD-7 ଚିନ୍ତା",
      "badge": "7 ପ୍ରଶ୍ନ • ଗତ 2 ସପ୍ତାହ",
      "desc": "ସାଧାରଣ ଚିନ୍ତା, ଅସ୍ଥିରତା ଏବଂ କର୍ମକ୍ଷେତ୍ରର ଚାପ ଯାଞ୍ଚ କରେ।",
      "timeframe": "ଗତ 2 ସପ୍ତାହରେ ନିମ୍ନଲିଖିତ ସମସ୍ୟାଗୁଡ଼ିକ ଆପଣଙ୍କୁ କେତେଥର ବିରକ୍ତ କରିଛି?",
      "options": [
        "ଆଦୌ ନୁହେଁ (0)",
        "କିଛି ଦିନ (1)",
        "ଅର୍ଦ୍ଧେକରୁ ଅଧିକ ଦିନ (2)",
        "ପ୍ରାୟ ପ୍ରତିଦିନ (3)"
      ],
      "questions": [
        "ଘାବରେଇବା, ଚିନ୍ତିତ ବା ଉତ୍ତେଜିତ ଅନୁଭବ କରିବା",
        "ଚିନ୍ତାକୁ ରୋକି ନ ପାରିବା ବା ନିୟନ୍ତ୍ରଣ କରି ନ ପାରିବା",
        "ବିଭିନ୍ନ ବିଷୟରେ ଅତ୍ୟଧିକ ଚିନ୍ତା କରିବା",
        "ଆରାମ କରିବାରେ ଅସୁବିଧା ହେବା",
        "ଏତେ ଅସ୍ଥିର ରହିବା ଯେ ସ୍ଥିର ଭାବେ ବସିବା କଷ୍ଟକର ହୁଏ",
        "ସହଜରେ ବିରକ୍ତ ବା ଚିଡ଼ିଚିଡ଼ା ହୋଇଯିବା",
        "କିଛି ଖରାପ ଘଟିବ ବୋଲି ଭୟ ଲାଗିବା"
      ],
      "bands": [
        {
          "label": "ସର୍ବନିମ୍ନ ଚିନ୍ତା (0–4)",
          "advice": "ଚିନ୍ତା ସର୍ବନିମ୍ନ ଅଛି। ନିୟମିତ ନିଦ ଏବଂ କାର୍ଯ୍ୟ ମଝିରେ ବିଶ୍ରାମ ଜାରି ରଖନ୍ତୁ।"
        },
        {
          "label": "ସାମାନ୍ୟ ଚିନ୍ତା (5–9)",
          "advice": "ସାମାନ୍ୟ ଚିନ୍ତା ଅଛି। ଗଭୀର ଶ୍ୱାସ ଅଭ୍ୟାସ କରନ୍ତୁ।"
        },
        {
          "label": "ମଧ୍ୟମ ଚିନ୍ତା (10–14)",
          "advice": "ମଧ୍ୟମ ଚିନ୍ତା ଅଛି। ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ କିମ୍ବା Tele-MANAS (14416) କୁ କଲ୍ କରନ୍ତୁ।"
        },
        {
          "label": "ଗୁରୁତର ଚିନ୍ତା (15–21)",
          "advice": "ଗୁରୁତର ଚିନ୍ତା ଅଛି। ଦୟାକରି ଶୀଘ୍ର ଚିକିତ୍ସା ସହାୟତା କିମ୍ବା Tele-MANAS 14416 ନିଅନ୍ତୁ।"
        }
      ]
    },
    "phq9": {
      "name": "ଅବସାଦ ଯାଞ୍ଚ (PHQ-9)",
      "shortName": "PHQ-9 ଅବସାଦ",
      "badge": "9 ପ୍ରଶ୍ନ • ଗତ 2 ସପ୍ତାହ",
      "desc": "ଉଦାସୀନତା, ଆଗ୍ରହ କମିବା, ଥକାପଣ ଏବଂ ନିଦ/ଭୋକ ପରିବର୍ତ୍ତନ ଯାଞ୍ଚ କରେ।",
      "timeframe": "ଗତ 2 ସପ୍ତାହରେ ନିମ୍ନଲିଖିତ ସମସ୍ୟାଗୁଡ଼ିକ ଆପଣଙ୍କୁ କେତେଥର ବିରକ୍ତ କରିଛି?",
      "options": [
        "ଆଦୌ ନୁହେଁ (0)",
        "କିଛି ଦିନ (1)",
        "ଅର୍ଦ୍ଧେକରୁ ଅଧିକ ଦିନ (2)",
        "ପ୍ରାୟ ପ୍ରତିଦିନ (3)"
      ],
      "questions": [
        "କାମରେ ବହୁତ କମ୍ ଆଗ୍ରହ ବା ଆନନ୍ଦ ଅନୁଭବ କରିବା",
        "ଉଦାସ, ନିରାଶ ବା ହତାଶ ଅନୁଭବ କରିବା",
        "ନିଦ ନ ହେବା ବା ଅତ୍ୟଧିକ ଶୋଇବା",
        "ଥକାପଣ ବା କମ୍ ଶକ୍ତି ଅନୁଭବ କରିବା",
        "ଭୋକ ନ ଲାଗିବା ବା ଅତ୍ୟଧିକ ଖାଇବା",
        "ନିଜ ବିଷୟରେ ଖରାପ ଭାବିବା ବା ନିଜକୁ ବିଫଳ ମନେ କରିବା",
        "ଖବରକାଗଜ ପଢ଼ିବା ବା ଟିଭି ଦେଖିବାରେ ଧ୍ୟାନ ନ ଲାଗିବା",
        "ଅନ୍ୟମାନେ ଜାଣିବା ଭଳି ଧୀରେ ଚାଲିବା/କହିବା କିମ୍ବା ବହୁତ ଅସ୍ଥିର ହୋଇ ବୁଲିବା",
        "ମରିଯିବା ଭଲ ହେବ ବା ନିଜକୁ କ୍ଷତି ପହଞ୍ଚାଇବାର ଚିନ୍ତା ଆସିବା"
      ],
      "bands": [
        {
          "label": "ସର୍ବନିମ୍ନ ବା ନାହିଁ (0–4)",
          "advice": "ଲକ୍ଷଣ ସର୍ବନିମ୍ନ। ସନ୍ତୁଳିତ ଆହାର ଓ ନିୟମିତ ବିଶ୍ରାମ ବଜାୟ ରଖନ୍ତୁ।"
        },
        {
          "label": "ସାମାନ୍ୟ ଅବସାଦ (5–9)",
          "advice": "ସାମାନ୍ୟ ଲକ୍ଷଣ ଅଛି। ଚାଲିବା ଓ ପରିବାର ସହ କଥାବାର୍ତ୍ତା ସାହାଯ୍ୟ କରିବ।"
        },
        {
          "label": "ମଧ୍ୟମ ଅବସାଦ (10–14)",
          "advice": "ମଧ୍ୟମ ଲକ୍ଷଣ ଅଛି। ଡାକ୍ତର କିମ୍ବା Tele-MANAS (14416) ସହ ପରାମର୍ଶ କରନ୍ତୁ।"
        },
        {
          "label": "ମଧ୍ୟମ-ଗୁରୁତର ଅବସାଦ (15–19)",
          "advice": "ଶୀଘ୍ର ଡାକ୍ତର କିମ୍ବା Tele-MANAS 14416 ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।"
        },
        {
          "label": "ଗୁରୁତର ଅବସାଦ (20–27)",
          "advice": "ଦୟାକରି ତୁରନ୍ତ ଚିକିତ୍ସା ସହାୟତା ନିଅନ୍ତୁ ଏବଂ Tele-MANAS 14416 କୁ କଲ୍ କରନ୍ତୁ।"
        }
      ]
    },
    "who5": {
      "name": "କଲ୍ୟାଣ ସୂଚକାଙ୍କ (WHO-5)",
      "shortName": "WHO-5 କଲ୍ୟାଣ",
      "badge": "5 ପ୍ରଶ୍ନ • ଗତ 2 ସପ୍ତାହ",
      "desc": "ସକାରାତ୍ମକ ଶକ୍ତି, ଶାନ୍ତି ଏବଂ ଦୈନନ୍ଦିନ ଆଗ୍ରହ ମାପ କରେ।",
      "timeframe": "ଗତ ଦୁଇ ସପ୍ତାହରେ ଆପଣ ପ୍ରତ୍ୟେକ ଉକ୍ତି ଅନୁଯାୟୀ କିପରି ଅନୁଭବ କରିଛନ୍ତି ବାଛନ୍ତୁ।",
      "options": [
        "ସବୁ ସମୟ (5)",
        "ଅଧିକାଂଶ ସମୟ (4)",
        "ଅର୍ଦ୍ଧେକରୁ ଅଧିକ ସମୟ (3)",
        "ଅର୍ଦ୍ଧେକରୁ କମ୍ ସମୟ (2)",
        "କିଛି ସମୟ (1)",
        "କେବେ ନୁହେଁ (0)"
      ],
      "questions": [
        "ମୁଁ ଖୁସି ଏବଂ ଭଲ ମନୋଭାବରେ ଅନୁଭବ କରିଛି",
        "ମୁଁ ଶାନ୍ତ ଏବଂ ଚାପମୁକ୍ତ ଅନୁଭବ କରିଛି",
        "ମୁଁ ସକ୍ରିୟ ଏବଂ ଉର୍ଜାବାନ ଅନୁଭବ କରିଛି",
        "ମୁଁ ସକାଳେ ସତେଜ ଏବଂ ବିଶ୍ରାମ ପାଇ ଉଠିଛି",
        "ମୋର ଦୈନନ୍ଦିନ ଜୀବନ ମୋ ପସନ୍ଦର ବିଷୟରେ ଭରି ରହିଛି"
      ],
      "bands": [
        {
          "label": "ଉଚ୍ଚ କଲ୍ୟାଣ (70–100%)",
          "advice": "ଆପଣଙ୍କ ମାନସିକ ସୁସ୍ଥତା ଭଲ ଅଛି। ଏହି ସୁସ୍ଥ ଅଭ୍ୟାସ ଜାରି ରଖନ୍ତୁ।"
        },
        {
          "label": "ମଧ୍ୟମ କଲ୍ୟାଣ (51–69%)",
          "advice": "ମଧ୍ୟମ ସୁସ୍ଥତା। ବିଶ୍ରାମ ଏବଂ ଆଲୋଚନା ପାଇଁ ସମୟ ବାହାର କରନ୍ତୁ।"
        },
        {
          "label": "କମିଥିବା କଲ୍ୟାଣ (29–50%)",
          "advice": "50% ବା କମ୍ ସ୍କୋର କମ୍ ସୁସ୍ଥତା ସୂଚାଏ। PHQ-9 ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ Tele-MANAS (14416) ସହ କଥା ହୁଅନ୍ତୁ।"
        },
        {
          "label": "ନିମ୍ନ କଲ୍ୟାଣ (0–28%)",
          "advice": "ଦୟାକରି ଡାକ୍ତର କିମ୍ବା Tele-MANAS 14416 (ମାଗଣା, 24×7) ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।"
        }
      ]
    },
    "k10": {
      "name": "ମାନସିକ ଚାପ ସ୍କେଲ୍ (K10)",
      "shortName": "K10 ଚାପ",
      "badge": "10 ପ୍ରଶ୍ନ • ଗତ 30 ଦିନ",
      "desc": "ଗତ ମାସର ଥକାପଣ, ଅସ୍ଥିରତା ଏବଂ ମାନସିକ ଚାପ ଆକଳନ କରେ।",
      "timeframe": "ଗତ 30 ଦିନରେ, ଆପଣ କେତେଥର ଅନୁଭବ କରିଛନ୍ତି ଯେ ଆପଣ...",
      "options": [
        "କେବେ ନୁହେଁ (1)",
        "ଅଳ୍ପ ସମୟ (2)",
        "କିଛି ସମୟ (3)",
        "ଅଧିକାଂଶ ସମୟ (4)",
        "ସବୁ ସମୟ (5)"
      ],
      "questions": [
        "...ବିନା କୌଣସି କାରଣରେ ଥକି ପଡ଼ିଥିଲେ?",
        "...ଭୟଭୀତ ବା ଚିନ୍ତିତ ଥିଲେ?",
        "...ଏତେ ଅସ୍ଥିର ଥିଲେ ଯେ କିଛି ଶାନ୍ତ କରିପାରିଲା ନାହିଁ?",
        "...ନିରାଶ ଅନୁଭବ କରୁଥିଲେ?",
        "...ଅସ୍ଥିର ବା ଚଞ୍ଚଳ ଥିଲେ?",
        "...ଏତେ ଅସ୍ଥିର ଥିଲେ ଯେ ସ୍ଥିର ହୋଇ ବସିପାରିଲେ ନାହିଁ?",
        "...ଉଦାସ ଥିଲେ?",
        "...ସବୁ କାମ ବହୁତ କଷ୍ଟକର ଲାଗୁଥିଲା?",
        "...ଏତେ ଦୁଃଖିତ ଥିଲେ ଯେ କିଛି ଖୁସି କରିପାରିଲା ନାହିଁ?",
        "...ନିଜକୁ ମୂଲ୍ୟହୀନ ମନେ କରୁଥିଲେ?"
      ],
      "bands": [
        {
          "label": "କମ୍ ଚାପ — ସୁସ୍ଥ (10–19)",
          "advice": "ମାନସିକ ଚାପ କମ୍ ଅଛି। କାର୍ଯ୍ୟ ଓ ଜୀବନର ସନ୍ତୁଳନ ରଖନ୍ତୁ।"
        },
        {
          "label": "ସାମାନ୍ୟ ମାନସିକ ଚାପ (20–24)",
          "advice": "ସାମାନ୍ୟ ଚାପ ଅଛି। ପର୍ଯ୍ୟାପ୍ତ ନିଦ ଓ ବିଶ୍ରାମ ନିଅନ୍ତୁ।"
        },
        {
          "label": "ମଧ୍ୟମ ମାନସିକ ଚାପ (25–29)",
          "advice": "ମଧ୍ୟମ ଚାପ ଅଛି। ଡାକ୍ତର ବା Tele-MANAS (14416) ସହ କଥା ହୁଅନ୍ତୁ।"
        },
        {
          "label": "ଗୁରୁତର ମାନସିକ ଚାପ (30–50)",
          "advice": "ଗୁରୁତର ଚାପ ଅଛି। ଦୟାକରି ତୁରନ୍ତ ସହାୟତା ନିଅନ୍ତୁ କିମ୍ବା Tele-MANAS 14416 କୁ କଲ୍ କରନ୍ତୁ।"
        }
      ]
    }
  },
  "ta": {
    "ui": {
      "govTop": "இந்திய அரசு • சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகம்",
      "langLabel": "மொழி",
      "dayLabel": "பகல்",
      "nightLabel": "இரவு",
      "headerTitle": "தொழில்சார் சுகாதாரத் துறை",
      "headerSub": "AIIHPH, கொல்கத்தா • சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகம், இந்திய அரசு",
      "backPortal": "ஆய்வக தளம்",
      "backBanner": "முகப்புப் பதாகை",
      "footerText": "<strong>AI OHS புத்தாக்க ஆய்வகம்</strong> — தொழிலாளர் மனநல சுய-பரிசோதனை • AIIH&amp;PH கொல்கத்தா (MoHFW) &amp; RLI கொல்கத்தா (DGOSH, MoLE), இந்திய அரசு",
      "crisisTitle": "நீங்கள் நெருக்கடியில் உள்ளீர்களா அல்லது உங்களைத் துன்புறுத்திக்கொள்ள நினைக்கிறீர்களா?",
      "crisisDesc": "சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகத்தால் இந்தியா முழுவதும் இலவச, ரகசிய, 24×7 மனநல உதவி.",
      "crisisCallBtn": "இப்போதே உதவி பெறுங்கள் — Tele-MANAS 14416 அழைக்கவும் (இலவசம், 24×7)",
      "crisisWebBtn": "Tele-MANAS இணையதளம் செல்லவும்",
      "heroKicker": "தொழிலாளர் மனநலம் & நல்வாழ்வு • ரகசிய சுய-பரிசோதனை",
      "heroTitle": "தொழிலாளர் மனநல சுய-பரிசோதனை",
      "heroSubtitle": "நான்கு சர்வதேச அங்கீகரிக்கப்பட்ட கருவிகள் மூலம் உங்கள் பதட்டம், மனநிலை, அன்றாட நல்வாழ்வு மற்றும் மன அழுத்தத்தை ரகசியமாகச் சரிபார்க்கவும்.",
      "privacyBadge": "100% தனிப்பட்டது — உங்கள் பதில்கள் உங்கள் சாதனத்தில் மட்டுமே இருக்கும்",
      "snapshotTitle": "உங்கள் மனநல பரிசோதனை நிலை",
      "completedLabel": "முடிந்தது",
      "notStartedLabel": "தொடங்கத் தயார்",
      "takeCheckBtn": "சுய-பரிசோதனையைத் தொடங்குக",
      "retakeBtn": "மீண்டும் பரிசோதிக்கவும்",
      "submitBtn": "என் முடிவைக் காட்டு",
      "resetBtn": "பதில்களை அழிக்கவும்",
      "printBtn": "அச்சிடு / சுருக்கத்தைச் சேமி",
      "answeredOf": "பதிலளிக்கப்பட்டது",
      "unansweredAlert": "முடிவைப் பார்ப்பதற்கு முன் அனைத்துக் கேள்விகளுக்கும் பதிலளிக்கவும்.",
      "resultTitle": "உங்கள் சுய-பரிசோதனை சுருக்கம்",
      "scoreLabel": "மொத்த மதிப்பெண்",
      "severityLabel": "பரிசோதனை நிலை",
      "guidanceLabel": "ஆதரவான அடுத்த படிகள்",
      "disclaimerTitle": "முக்கிய அறிவிப்பு",
      "disclaimerText": "இந்தச் சுய-பரிசோதனைகள் விழிப்புணர்வுக்கானவை மட்டுமே, மருத்துவ நோய் கண்டறிதல் அல்ல. தயவுசெய்து மருத்துவரை அணுகவும்.",
      "item9AlertTitle": "நீங்கள் தனியாக இல்லை — உடனடி உதவி உள்ளது",
      "item9AlertDesc": "உங்களைத் துன்புறுத்தும் எண்ணங்களைக் குறிப்பிட்டுள்ளீர்கள். உடனடியாக Tele-MANAS 14416 (இலவசம், 24×7) அழைக்கவும் அல்லது மருத்துவரிடம் பேசவும்."
    },
    "gad7": {
      "name": "பதட்டப் பரிசோதனை (GAD-7)",
      "shortName": "GAD-7 பதட்டம்",
      "badge": "7 கேள்விகள் • கடந்த 2 வாரங்கள்",
      "desc": "பொதுவான பதட்டம், அமைதியின்மை, அதிக கவலை மற்றும் பணி அழுத்தத்தைச் சரிபார்க்கிறது.",
      "timeframe": "கடந்த 2 வாரங்களில், கீழ்க்கண்ட பிரச்சனைகளால் நீங்கள் எத்தனை முறை பாதிக்கப்பட்டீர்கள்?",
      "options": [
        "எப்போதும் இல்லை (0)",
        "சில நாட்கள் (1)",
        "பாதிக்கும் மேற்பட்ட நாட்கள் (2)",
        "கிட்டத்தட்ட தினமும் (3)"
      ],
      "questions": [
        "பதட்டமாக, கவலையாக அல்லது அமைதியற்றதாக உணர்தல்",
        "கவலைப்படுவதை நிறுத்தவோ கட்டுப்படுத்தவோ முடியாமை",
        "பல்வேறு விஷயங்களைப் பற்றி அதிகமாகக் கவலைப்படுதல்",
        "ஓய்வெடுக்கச் சிரமப்படுதல்",
        "அமைதியாக உட்கார முடியாத அளவிற்குப் பரபரப்பாக இருத்தல்",
        "எளிதில் எரிச்சலடைதல் அல்லது கோபப்படுதல்",
        "ஏதோ பயங்கரமானது நடக்கப்போவது போலப் பயப்படுதல்"
      ],
      "bands": [
        {
          "label": "குறைந்தபட்ச பதட்டம் (0–4)",
          "advice": "பதட்ட அறிகுறிகள் குறைவாக உள்ளன. நல்ல தூக்கம் மற்றும் சிறு ஓய்வுகளைத் தொடரவும்."
        },
        {
          "label": "லேசான பதட்டம் (5–9)",
          "advice": "லேசான பதட்டம் உள்ளது. ஆழ்ந்த மூச்சுப் பயிற்சி மற்றும் மன அழுத்தத்தைப் பகிர்தல் உதவும்."
        },
        {
          "label": "மிதமான பதட்டம் (10–14)",
          "advice": "மிதமான பதட்டம் உள்ளது. மருத்துவரை அணுகவும் அல்லது Tele-MANAS (14416) அழைக்கவும்."
        },
        {
          "label": "கடுமையான பதட்டம் (15–21)",
          "advice": "கடுமையான பதட்டம் உள்ளது. உடனடியாக மருத்துவ உதவி அல்லது Tele-MANAS 14416 பெறவும்."
        }
      ]
    },
    "phq9": {
      "name": "மனச்சோர்வு பரிசோதனை (PHQ-9)",
      "shortName": "PHQ-9 மனச்சோர்வு",
      "badge": "9 கேள்விகள் • கடந்த 2 வாரங்கள்",
      "desc": "மனத்தளர்ச்சி, ஆர்வமின்மை, சோர்வு மற்றும் தூக்கம்/பசி மாற்றங்களைச் சரிபார்க்கிறது.",
      "timeframe": "கடந்த 2 வாரங்களில், கீழ்க்கண்ட பிரச்சனைகளால் நீங்கள் எத்தனை முறை பாதிக்கப்பட்டீர்கள்?",
      "options": [
        "எப்போதும் இல்லை (0)",
        "சில நாட்கள் (1)",
        "பாதிக்கும் மேற்பட்ட நாட்கள் (2)",
        "கிட்டத்தட்ட தினமும் (3)"
      ],
      "questions": [
        "செயல்களில் குறைந்த ஆர்வம் அல்லது மகிழ்ச்சி",
        "மனச்சோர்வு, வருத்தம் அல்லது நம்பிக்கையற்ற உணர்வு",
        "தூங்குவதில் சிரமம் அல்லது அதிகமாகத் தூங்குதல்",
        "சோர்வாக உணர்தல் அல்லது ஆற்றல் குறைவு",
        "பசியின்மை அல்லது அதிகமாக உண்ணுதல்",
        "உங்களைப் பற்றி மோசமாக உணர்தல் — தோல்வியடைந்ததாக எண்ணுதல்",
        "செய்தித்தாள் படிப்பதிலோ டிவி பார்ப்பதிலோ கவனம் செலுத்த முடியாமை",
        "மற்றவர்கள் கவனிக்கும் அளவிற்கு மெதுவாகப் பேசுதல்/நடத்தல் அல்லது மிகுந்த பரபரப்புடன் இருத்தல்",
        "இறப்பது மேல் அல்லது உங்களைத் துன்புறுத்திக்கொள்ளும் எண்ணங்கள்"
      ],
      "bands": [
        {
          "label": "குறைந்தபட்சம் அல்லது இல்லை (0–4)",
          "advice": "அறிகுறிகள் குறைவாக உள்ளன. சீரான ஓய்வும் ஆரோக்கியமான உணவும் தொடரவும்."
        },
        {
          "label": "லேசான மனச்சோர்வு (5–9)",
          "advice": "லேசான அறிகுறிகள் உள்ளன. நடைப்பயிற்சி மற்றும் குடும்பத்தினருடன் பேசுதல் உதவும்."
        },
        {
          "label": "மிதமான மனச்சோர்வு (10–14)",
          "advice": "மிதமான அறிகுறிகள் உள்ளன. மருத்துவர் அல்லது Tele-MANAS (14416) ஆலோசனை பெறவும்."
        },
        {
          "label": "மிதமான-கடுமையான மனச்சோர்வு (15–19)",
          "advice": "விரைவில் மனநல நிபுணர் அல்லது Tele-MANAS 14416 ஐத் தொடர்பு கொள்ளவும்."
        },
        {
          "label": "கடுமையான மனச்சோர்வு (20–27)",
          "advice": "உடனடியாக மருத்துவ உதவி பெறவும் மற்றும் Tele-MANAS 14416 அழைக்கவும்."
        }
      ]
    },
    "who5": {
      "name": "நல்வாழ்வு குறியீடு (WHO-5)",
      "shortName": "WHO-5 நல்வாழ்வு",
      "badge": "5 கேள்விகள் • கடந்த 2 வாரங்கள்",
      "desc": "நேர்மறை மன ஆற்றல், அமைதி மற்றும் அன்றாட ஆர்வத்தை அளவிடுகிறது.",
      "timeframe": "கடந்த இரண்டு வாரங்களில் கீழ்க்கண்ட கூற்றுகளின்படி நீங்கள் எப்படி உணர்ந்தீர்கள் என்பதைத் தேர்ந்தெடுக்கவும்.",
      "options": [
        "எப்போதும் (5)",
        "பெரும்பாலான நேரம் (4)",
        "பாதிக்கும் மேற்பட்ட நேரம் (3)",
        "பாதிக்கும் குறைவான நேரம் (2)",
        "சில நேரம் (1)",
        "எப்போதும் இல்லை (0)"
      ],
      "questions": [
        "நான் மகிழ்ச்சியாகவும் உற்சாகமாகவும் உணர்ந்தேன்",
        "நான் அமைதியாகவும் மன அழுத்தமின்றியும் உணர்ந்தேன்",
        "நான் சுறுசுறுப்பாகவும் ஆற்றலுடனும் உணர்ந்தேன்",
        "நான் புத்துணர்ச்சியுடனும் ஓய்வுடனும் கண்விழித்தேன்",
        "என் அன்றாட வாழ்க்கை எனக்கு ஆர்வமுள்ள விஷயங்களால் நிறைந்திருந்தது"
      ],
      "bands": [
        {
          "label": "உயர் நல்வாழ்வு (70–100%)",
          "advice": "உங்கள் மன நல்வாழ்வு சிறப்பாக உள்ளது. இந்த நல்ல பழக்கங்களைத் தொடரவும்."
        },
        {
          "label": "மிதமான நல்வாழ்வு (51–69%)",
          "advice": "மிதமான நல்வாழ்வு. ஓய்வு மற்றும் உரையாடலுக்கு நேரம் ஒதுக்குங்கள்."
        },
        {
          "label": "குறைந்த நல்வாழ்வு (29–50%)",
          "advice": "50% அல்லது குறைவான மதிப்பெண் குறைந்த நல்வாழ்வைக் காட்டுகிறது. PHQ-9 பரிசோதித்து Tele-MANAS (14416) உடன் பேசவும்."
        },
        {
          "label": "மிகக் குறைந்த நல்வாழ்வு (0–28%)",
          "advice": "தயவுசெய்து மருத்துவர் அல்லது Tele-MANAS 14416 (இலவசம், 24×7) அழைக்கவும்."
        }
      ]
    },
    "k10": {
      "name": "மன அழுத்த அளவுகோல் (K10)",
      "shortName": "K10 மன அழுத்தம்",
      "badge": "10 கேள்விகள் • கடந்த 30 நாட்கள்",
      "desc": "கடந்த மாதத்தின் சோர்வு, பதட்டம் மற்றும் மன உளைச்சலை மதிப்பிடுகிறது.",
      "timeframe": "கடந்த 30 நாட்களில், நீங்கள் எத்தனை முறை இவ்வாறு உணர்ந்தீர்கள்...",
      "options": [
        "எப்போதும் இல்லை (1)",
        "சிறிது நேரம் (2)",
        "சில நேரம் (3)",
        "பெரும்பாலான நேரம் (4)",
        "எப்போதும் (5)"
      ],
      "questions": [
        "...காரணமின்றி சோர்வாக இருந்தீர்களா?",
        "...பதட்டமாக இருந்தீர்களா?",
        "...எதனாலும் அமைதிப்படுத்த முடியாத அளவு பதட்டமாக இருந்தீர்களா?",
        "...நம்பிக்கையற்றவராக இருந்தீர்களா?",
        "...அமைதியற்று அல்லது பரபரப்பாக இருந்தீர்களா?",
        "...அமைதியாக உட்கார முடியாத அளவு பரபரப்பாக இருந்தீர்களா?",
        "...மனச்சோர்வடைந்து இருந்தீர்களா?",
        "...எல்லாமே மிகுந்த முயற்சியாகத் தோன்றியதா?",
        "...எதனாலும் மகிழ்ச்சியடைய முடியாத அளவு சோகமாக இருந்தீர்களா?",
        "...உங்களைப் பயனற்றவராக உணர்ந்தீர்களா?"
      ],
      "bands": [
        {
          "label": "குறைந்த அழுத்தம் — நலம் (10–19)",
          "advice": "மன அழுத்தம் குறைவாக உள்ளது. பணி-வாழ்க்கை சமநிலையைப் பேணுங்கள்."
        },
        {
          "label": "லேசான மன அழுத்தம் (20–24)",
          "advice": "லேசான அழுத்தம் உள்ளது. தூக்கத்திற்கும் ஓய்விற்கும் முன்னுரிமை கொடுங்கள்."
        },
        {
          "label": "மிதமான மன அழுத்தம் (25–29)",
          "advice": "மிதமான அழுத்தம் உள்ளது. மருத்துவர் அல்லது Tele-MANAS (14416) ஆலோசனை பெறவும்."
        },
        {
          "label": "கடுமையான மன அழுத்தம் (30–50)",
          "advice": "கடுமையான அழுத்தம் உள்ளது. உடனடியாக உதவி பெறவும் அல்லது Tele-MANAS 14416 அழைக்கவும்."
        }
      ]
    }
  },
  "te": {
    "ui": {
      "govTop": "భారత ప్రభుత్వం • ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ",
      "langLabel": "భాష",
      "dayLabel": "పగలు",
      "nightLabel": "రాత్రి",
      "headerTitle": "వృత్తిపరమైన ఆరోగ్య విభాగం",
      "headerSub": "AIIHPH, కోల్‌కతా • ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
      "backPortal": "ల్యాబ్ పోర్టల్",
      "backBanner": "డిస్‌ప్లే బ్యానర్",
      "footerText": "<strong>AI OHS ఇన్నోవేషన్ ల్యాబ్</strong> — కార్మికుల మానసిక ఆరోగ్య స్వీయ-తనిఖీ • AIIH&amp;PH కోల్‌కతా (MoHFW) &amp; RLI కోల్‌కతా (DGOSH, MoLE), భారత ప్రభుత్వం",
      "crisisTitle": "మీరు సంక్షోభంలో ఉన్నారా లేదా మిమ్మల్ని మీరు హాని చేసుకోవాలని ఆలోచిస్తున్నారా?",
      "crisisDesc": "ఆరోగ్య మరియు కుటుంబ సంక్షేమ మంత్రిత్వ శాఖ ద్వారా భారతదేశం అంతటా ఉచిత, గోప్యమైన, 24×7 మానసిక ఆరోగ్య సహాయం.",
      "crisisCallBtn": "ఇప్పుడే సహాయం పొందండి — Tele-MANAS 14416 కు కాల్ చేయండి (ఉచితం, 24×7)",
      "crisisWebBtn": "Tele-MANAS పోర్టల్ చూడండి",
      "heroKicker": "కార్మికుల మానసిక ఆరోగ్యం & శ్రేయస్సు • గోప్యమైన స్వీయ-తనిఖీ",
      "heroTitle": "కార్మికుల మానసిక ఆరోగ్య స్వీయ-తనిఖీ",
      "heroSubtitle": "నాలుగు అంతర్జాతీయ ప్రామాణిక సాధనాల ద్వారా మీ ఆందోళన, మనోభావం, దైనందిన శ్రేయస్సు మరియు ఒత్తిడిని గోప్యంగా తనిఖీ చేసుకోండి.",
      "privacyBadge": "100% ప్రైవేట్ — మీ సమాధానాలు మీ పరికరంలోనే ఉంటాయి",
      "snapshotTitle": "మీ మానసిక ఆరోగ్య తనిఖీ స్థితి",
      "completedLabel": "పూర్తయింది",
      "notStartedLabel": "ప్రారంభించడానికి సిద్ధం",
      "takeCheckBtn": "స్వీయ-తనిఖీ ప్రారంభించండి",
      "retakeBtn": "మళ్ళీ తనిఖీ చేయండి",
      "submitBtn": "నా ఫలితాన్ని చూపించు",
      "resetBtn": "సమాధానాలు క్లియర్ చేయండి",
      "printBtn": "ప్రింట్ / సారాంశాన్ని సేవ్ చేయండి",
      "answeredOf": "సమాధానమిచ్చారు",
      "unansweredAlert": "ఫలితం చూసే ముందు దయచేసి అన్ని ప్రశ్నలకు సమాధానం ఇవ్వండి.",
      "resultTitle": "మీ స్వీయ-తనిఖీ సారాంశం",
      "scoreLabel": "మొత్తం స్కోర్",
      "severityLabel": "తనిఖీ సూచన",
      "guidanceLabel": "సహాయక తదుపరి చర్యలు",
      "disclaimerTitle": "ముఖ్యమైన గమనిక",
      "disclaimerText": "ఈ స్వీయ-తనిఖీలు అవగాహన కోసం మాత్రమే, వైద్య నిర్ధారణ కాదు. దయచేసి వైద్యుడిని సంప్రదించండి.",
      "item9AlertTitle": "మీరు ఒంటరిగా లేరు — తక్షణ సహాయం అందుబాటులో ఉంది",
      "item9AlertDesc": "మిమ్మల్ని మీరు హాని చేసుకునే ఆలోచనలను సూచించారు. దయచేసి వెంటనే Tele-MANAS 14416 (ఉచితం, 24×7) కు కాల్ చేయండి లేదా వైద్యుడితో మాట్లాడండి."
    },
    "gad7": {
      "name": "ఆందోళన తనిఖీ (GAD-7)",
      "shortName": "GAD-7 ఆందోళన",
      "badge": "7 ప్రశ్నలు • గత 2 వారాలు",
      "desc": "సాధారణ ఆందోళన, అశాంతి మరియు పని ఒత్తిడిని తనిఖీ చేస్తుంది.",
      "timeframe": "గత 2 వారాలలో, ఈ క్రింది సమస్యలతో మీరు ఎన్నిసార్లు బాధపడ్డారు?",
      "options": [
        "అసలు లేదు (0)",
        "కొన్ని రోజులు (1)",
        "సగానికి పైగా రోజులు (2)",
        "దాదాపు ప్రతిరోజూ (3)"
      ],
      "questions": [
        "ఆందోళనగా, కంగారుగా లేదా ఉద్రిక్తంగా అనిపించడం",
        "ఆందోళనను ఆపలేకపోవడం లేదా నియంత్రించలేకపోవడం",
        "వివిధ విషయాల గురించి అతిగా ఆందోళన చెందడం",
        "విశ్రాంతి తీసుకోవడంలో ఇబ్బంది కలగడం",
        "నిశ్చలంగా కూర్చోలేనంత అశాంతిగా ఉండటం",
        "సులభంగా చిరాకుపడటం లేదా కోపం రావడం",
        "ఏదో చెడు జరుగుతుందేమోనని భయపడటం"
      ],
      "bands": [
        {
          "label": "కనీస ఆందోళన (0–4)",
          "advice": "ఆందోళన లక్షణాలు తక్కువగా ఉన్నాయి. మంచి నిద్ర మరియు చిన్న విరామాలను కొనసాగించండి."
        },
        {
          "label": "తేలికపాటి ఆందోళన (5–9)",
          "advice": "తేలికపాటి ఆందోళన ఉంది. లోతైన శ్వాస వ్యాయామం చేయండి."
        },
        {
          "label": "మధ్యస్థ ఆందోళన (10–14)",
          "advice": "మధ్యస్థ ఆందోళన ఉంది. వైద్యుడిని సంప్రదించండి లేదా Tele-MANAS (14416) కు కాల్ చేయండి."
        },
        {
          "label": "తీవ్రమైన ఆందోళన (15–21)",
          "advice": "తీవ్రమైన ఆందోళన ఉంది. దయచేసి వెంటనే వైద్య సహాయం లేదా Tele-MANAS 14416 పొందండి."
        }
      ]
    },
    "phq9": {
      "name": "నిరాశ తనిఖీ (PHQ-9)",
      "shortName": "PHQ-9 నిరాశ",
      "badge": "9 ప్రశ్నలు • గత 2 వారాలు",
      "desc": "విచారం, ఆసక్తి లేకపోవడం, అలసట మరియు నిద్ర/ఆకలి మార్పులను తనిఖీ చేస్తుంది.",
      "timeframe": "గత 2 వారాలలో, ఈ క్రింది సమస్యలతో మీరు ఎన్నిసార్లు బాధపడ్డారు?",
      "options": [
        "అసలు లేదు (0)",
        "కొన్ని రోజులు (1)",
        "సగానికి పైగా రోజులు (2)",
        "దాదాపు ప్రతిరోజూ (3)"
      ],
      "questions": [
        "పనులు చేయడంలో తక్కువ ఆసక్తి లేదా ఆనందం ఉండటం",
        "విచారంగా, నిరాశగా లేదా నిస్సహాయంగా అనిపించడం",
        "నిద్ర పట్టకపోవడం లేదా ఎక్కువగా నిద్రపోవడం",
        "అలసటగా లేదా శక్తి తక్కువగా అనిపించడం",
        "ఆకలి తగ్గడం లేదా ఎక్కువగా తినడం",
        "మీ గురించి మీరే చెడుగా భావించడం — లేదా విఫలమయ్యారని అనిపించడం",
        "వార్తాపత్రిక చదవడం లేదా టీవీ చూడటంలో ఏకాగ్రత లోపించడం",
        "ఇతరులు గమనించేంత నెమ్మదిగా నడవడం/మాట్లాడటం లేదా అతిగా తిరుగుతూ ఉండటం",
        "చనిపోవడం మంచిదని లేదా మిమ్మల్ని మీరు హాని చేసుకునే ఆలోచనలు రావడం"
      ],
      "bands": [
        {
          "label": "కనీసం లేదా లేదు (0–4)",
          "advice": "లక్షణాలు తక్కువగా ఉన్నాయి. సమతుల్య ఆహారం మరియు విశ్రాంతిని కొనసాగించండి."
        },
        {
          "label": "తేలికపాటి నిరాశ (5–9)",
          "advice": "తేలికపాటి లక్షణాలు ఉన్నాయి. నడక మరియు కుటుంబంతో మాట్లాడటం సహాయపడుతుంది."
        },
        {
          "label": "మధ్యస్థ నిరాశ (10–14)",
          "advice": "మధ్యస్థ లక్షణాలు ఉన్నాయి. వైద్యుడు లేదా Tele-MANAS (14416) సలహా తీసుకోండి."
        },
        {
          "label": "మధ్యస్థ-తీవ్రమైన నిరాశ (15–19)",
          "advice": "త్వరగా మానసిక ఆరోగ్య నిపుణుడిని లేదా Tele-MANAS 14416 ను సంప్రదించండి."
        },
        {
          "label": "తీవ్రమైన నిరాశ (20–27)",
          "advice": "దయచేసి వెంటనే వైద్య సహాయం తీసుకోండి మరియు Tele-MANAS 14416 కు కాల్ చేయండి."
        }
      ]
    },
    "who5": {
      "name": "శ్రేయస్సు సూచిక (WHO-5)",
      "shortName": "WHO-5 శ్రేయస్సు",
      "badge": "5 ప్రశ్నలు • గత 2 వారాలు",
      "desc": "సానుకూల శక్తి, ప్రశాంతత మరియు దైనందిన ఆసక్తిని కొలుస్తుంది.",
      "timeframe": "గత రెండు వారాలలో ప్రతి వాక్యం ప్రకారం మీరు ఎలా భావించారో ఎంచుకోండి.",
      "options": [
        "ఎల్లప్పుడూ (5)",
        "చాలావరకు (4)",
        "సగానికి పైగా సమయం (3)",
        "సగానికి తక్కువ సమయం (2)",
        "కొంత సమయం (1)",
        "ఎప్పుడూ లేదు (0)"
      ],
      "questions": [
        "నేను సంతోషంగా మరియు ఉల్లాసంగా ఉన్నాను",
        "నేను ప్రశాంతంగా మరియు ఒత్తిడి లేకుండా ఉన్నాను",
        "నేను చురుకుగా మరియు శక్తివంతంగా ఉన్నాను",
        "ఉదయం తాజాగా మరియు విశ్రాంతిగా నిద్రలేచాను",
        "నా దైనందిన జీవితం నాకు ఆసక్తికరమైన విషయాలతో నిండి ఉంది"
      ],
      "bands": [
        {
          "label": "అధిక శ్రేయస్సు (70–100%)",
          "advice": "మీ మానసిక శ్రేయస్సు బలంగా ఉంది. ఈ మంచి అలవాట్లను కొనసాగించండి."
        },
        {
          "label": "మధ్యస్థ శ్రేయస్సు (51–69%)",
          "advice": "మధ్యస్థ శ్రేయస్సు. విశ్రాంతి మరియు సంభాషణలకు సమయం కేటాయించండి."
        },
        {
          "label": "తగ్గిన శ్రేయస్సు (29–50%)",
          "advice": "50% లేదా తక్కువ స్కోర్ తగ్గిన శ్రేయస్సును సూచిస్తుంది. PHQ-9 తనిఖీ చేసి Tele-MANAS (14416) తో మాట్లాడండి."
        },
        {
          "label": "తక్కువ శ్రేయస్సు (0–28%)",
          "advice": "దయచేసి వైద్యుడిని లేదా Tele-MANAS 14416 (ఉచితం, 24×7) ను సంప్రదించండి."
        }
      ]
    },
    "k10": {
      "name": "మానసిక ఒత్తిడి స్కేల్ (K10)",
      "shortName": "K10 ఒత్తిడి",
      "badge": "10 ప్రశ్నలు • గత 30 రోజులు",
      "desc": "గత నెలలోని అలసట, ఆందోళన మరియు మానసిక వేదనను అంచనా వేస్తుంది.",
      "timeframe": "గత 30 రోజులలో, మీరు ఎన్నిసార్లు ఇలా భావించారు...",
      "options": [
        "ఎప్పుడూ లేదు (1)",
        "కొద్ది సమయం (2)",
        "కొంత సమయం (3)",
        "చాలా సమయం (4)",
        "ఎల్లప్పుడూ (5)"
      ],
      "questions": [
        "...ఎటువంటి కారణం లేకుండా అలసిపోయారా?",
        "...కంగారుగా లేదా ఆందోళనగా ఉన్నారా?",
        "...దేనివల్లనూ శాంతించలేనంత ఆందోళనగా ఉన్నారా?",
        "...నిస్సహాయంగా ఉన్నారా?",
        "...అశాంతిగా లేదా కదులుతూ ఉన్నారా?",
        "...నిశ్చలంగా కూర్చోలేనంత అశాంతిగా ఉన్నారా?",
        "...విచారంగా ఉన్నారా?",
        "...ప్రతి పని చాలా కష్టంగా అనిపించిందా?",
        "...దేనివల్లనూ సంతోషించలేనంత బాధగా ఉన్నారా?",
        "...మిమ్మల్ని మీరు పనికిరానివారిగా భావించారా?"
      ],
      "bands": [
        {
          "label": "తక్కువ ఒత్తిడి — బాగున్నారు (10–19)",
          "advice": "మానసిక ఒత్తిడి తక్కువగా ఉంది. పని-జీవిత సమతుల్యతను కాపాడుకోండి."
        },
        {
          "label": "తేలికపాటి మానసిక ఒత్తిడి (20–24)",
          "advice": "తేలికపాటి ఒత్తిడి ఉంది. నిద్ర మరియు విశ్రాంతికి ప్రాధాన్యత ఇవ్వండి."
        },
        {
          "label": "మధ్యస్థ మానసిక ఒత్తిడి (25–29)",
          "advice": "మధ్యస్థ ఒత్తిడి ఉంది. వైద్యుడు లేదా Tele-MANAS (14416) ను సంప్రదించండి."
        },
        {
          "label": "తీవ్రమైన మానసిక ఒత్తిడి (30–50)",
          "advice": "తీవ్రమైన ఒత్తిడి ఉంది. దయచేసి వెంటనే సహాయం పొందండి లేదా Tele-MANAS 14416 కు కాల్ చేయండి."
        }
      ]
    }
  },
  "kn": {
    "ui": {
      "govTop": "ಭಾರತ ಸರ್ಕಾರ • ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ",
      "langLabel": "ಭಾಷೆ",
      "dayLabel": "ಹಗಲು",
      "nightLabel": "ರಾತ್ರಿ",
      "headerTitle": "ವೃತ್ತಿಪರ ಆರೋಗ್ಯ ವಿಭಾಗ",
      "headerSub": "AIIHPH, ಕೋಲ್ಕತ್ತಾ • ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ",
      "backPortal": "ಲ್ಯಾಬ್ ಪೋರ್ಟಲ್",
      "backBanner": "ಡಿಸ್‌ಪ್ಲೇ ಬ್ಯಾನರ್",
      "footerText": "<strong>AI OHS ಇನ್ನೋವೇಶನ್ ಲ್ಯಾಬ್</strong> — ಕಾರ್ಮಿಕರ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸ್ವಯಂ-ಪರೀಕ್ಷೆ • AIIH&amp;PH ಕೋಲ್ಕತ್ತಾ (MoHFW) ಮತ್ತು RLI ಕೋಲ್ಕತ್ತಾ (DGOSH, MoLE), ಭಾರತ ಸರ್ಕಾರ",
      "crisisTitle": "ನೀವು ಸಂಕಷ್ಟದಲ್ಲಿದ್ದೀರಾ ಅಥವಾ ನಿಮಗೆ ನೀವೇ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ?",
      "crisisDesc": "ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯದಿಂದ ಭಾರತದಾದ್ಯಂತ ಉಚಿತ, ಗೌಪ್ಯ, 24×7 ಮಾನಸಿಕ ಆರೋಗ್ಯ ಬೆಂಬಲ.",
      "crisisCallBtn": "ಈಗಲೇ ಸಹಾಯ ಪಡೆಯಿರಿ — Tele-MANAS 14416 ಗೆ ಕರೆ ಮಾಡಿ (ಉಚಿತ, 24×7)",
      "crisisWebBtn": "Tele-MANAS ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
      "heroKicker": "ಕಾರ್ಮಿಕರ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಯೋಗಕ್ಷೇಮ • ಗೌಪ್ಯ ಸ್ವಯಂ-ಪರೀಕ್ಷೆ",
      "heroTitle": "ಕಾರ್ಮಿಕರ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸ್ವಯಂ-ಪರೀಕ್ಷೆ",
      "heroSubtitle": "ನಾಲ್ಕು ಪ್ರಮಾಣೀಕೃತ ಸಾಧನಗಳ ಮೂಲಕ ನಿಮ್ಮ ಆತಂಕ, ಮನಃಸ್ಥಿತಿ, ದೈನಂದಿನ ಯೋಗಕ್ಷೇಮ ಮತ್ತು ಒತ್ತಡವನ್ನು ಗೌಪ್ಯವಾಗಿ ಪರಿಶೀಲಿಸಿ.",
      "privacyBadge": "100% ಖಾಸಗಿ — ನಿಮ್ಮ ಉತ್ತರಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿಯೇ ಉಳಿಯುತ್ತವೆ",
      "snapshotTitle": "ನಿಮ್ಮ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಪರೀಕ್ಷೆಯ ಸ್ಥಿತಿ",
      "completedLabel": "ಪೂರ್ಣಗೊಂಡಿದೆ",
      "notStartedLabel": "ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧ",
      "takeCheckBtn": "ಸ್ವಯಂ-ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ",
      "retakeBtn": "ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ",
      "submitBtn": "ನನ್ನ ಫಲಿತಾಂಶ ತೋರಿಸಿ",
      "resetBtn": "ಉತ್ತರಗಳನ್ನು ಅಳಿಸಿ",
      "printBtn": "ಪ್ರಿಂಟ್ / ಸಾರಾಂಶ ಉಳಿಸಿ",
      "answeredOf": "ಉತ್ತರಿಸಲಾಗಿದೆ",
      "unansweredAlert": "ಫಲಿತಾಂಶ ನೋಡುವ ಮೊದಲು ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.",
      "resultTitle": "ನಿಮ್ಮ ಸ್ವಯಂ-ಪರೀಕ್ಷಾ ಸಾರಾಂಶ",
      "scoreLabel": "ಒಟ್ಟು ಅಂಕ",
      "severityLabel": "ಪರೀಕ್ಷಾ ಸೂಚನೆ",
      "guidanceLabel": "ಮುಂದಿನ ಸಹಾಯಕ ಹೆಜ್ಜೆಗಳು",
      "disclaimerTitle": "ಪ್ರಮುಖ ಸೂಚನೆ",
      "disclaimerText": "ಈ ಸ್ವಯಂ-ಪರೀಕ್ಷೆಗಳು ಕೇವಲ ಅರಿವು ಮತ್ತು ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಗಾಗಿ ಮಾತ್ರ, ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ದಯವಿಟ್ಟು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "item9AlertTitle": "ನೀವು ಒಬ್ಬಂಟಿಯಾಗಿಲ್ಲ — ತಕ್ಷಣದ ಸಹಾಯ ಲಭ್ಯವಿದೆ",
      "item9AlertDesc": "ನಿಮಗೆ ನೀವೇ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಆಲೋಚನೆಗಳನ್ನು ಸೂಚಿಸಿದ್ದೀರಿ. ದಯವಿಟ್ಟು ತಕ್ಷಣ Tele-MANAS 14416 (ಉಚಿತ, 24×7) ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ."
    },
    "gad7": {
      "name": "ಆತಂಕ ಪರೀಕ್ಷೆ (GAD-7)",
      "shortName": "GAD-7 ಆತಂಕ",
      "badge": "7 ಪ್ರಶ್ನೆಗಳು • ಕಳೆದ 2 ವಾರಗಳು",
      "desc": "ಸಾಮಾನ್ಯ ಆತಂಕ, ಚಡಪಡಿಕೆ, ಅತಿಯಾದ ಚಿಂತೆ ಮತ್ತು ಕೆಲಸದ ಒತ್ತಡವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.",
      "timeframe": "ಕಳೆದ 2 ವಾರಗಳಲ್ಲಿ, ಈ ಕೆಳಗಿನ ಸಮಸ್ಯೆಗಳಿಂದ ನೀವು ಎಷ್ಟು ಬಾರಿ ತೊಂದರೆ ಅನುಭವಿಸಿದ್ದೀರಿ?",
      "options": [
        "ಖಂಡಿತ ಇಲ್ಲ (0)",
        "ಕೆಲವು ದಿನಗಳು (1)",
        "ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ದಿನಗಳು (2)",
        "ಬಹುತೇಕ ಪ್ರತಿದಿನ (3)"
      ],
      "questions": [
        "ಗಾಬರಿ, ಆತಂಕ ಅಥವಾ ಉದ್ವೇಗ ಅನುಭವಿಸುವುದು",
        "ಚಿಂತೆಯನ್ನು ನಿಲ್ಲಿಸಲು ಅಥವಾ ನಿಯಂತ್ರಿಸಲು ಸಾಧ್ಯವಾಗದಿರುವುದು",
        "ವಿವಿಧ ವಿಷಯಗಳ ಬಗ್ಗೆ ಅತಿಯಾಗಿ ಚಿಂತಿಸುವುದು",
        "ವಿಶ್ರಾಂತಿ ಪಡೆಯಲು ಕಷ್ಟವಾಗುವುದು",
        "ಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಲು ಕಷ್ಟವಾಗುವಷ್ಟು ಚಡಪಡಿಕೆ",
        "ಸುಲಭವಾಗಿ ಕಿರಿಕಿರಿಗೊಳ್ಳುವುದು ಅಥವಾ ಕೋಪಗೊಳ್ಳುವುದು",
        "ಏನೋ ಕೆಟ್ಟದ್ದು ಸಂಭವಿಸಲಿದೆ ಎಂಬ ಭಯವಾಗುವುದು"
      ],
      "bands": [
        {
          "label": "ಕನಿಷ್ಠ ಆತಂಕ (0–4)",
          "advice": "ಆತಂಕದ ಲಕ್ಷಣಗಳು ಕನಿಷ್ಠವಾಗಿವೆ. ಉತ್ತಮ ನಿದ್ರೆ ಮತ್ತು ಸಣ್ಣ ವಿರಾಮಗಳನ್ನು ಮುಂದುವರಿಸಿ."
        },
        {
          "label": "ಸೌಮ್ಯ ಆತಂಕ (5–9)",
          "advice": "ಸೌಮ್ಯ ಆತಂಕವಿದೆ. ಆಳವಾದ ಉಸಿರಾಟ ಅಭ್ಯಾಸ ಮಾಡಿ ಮತ್ತು ಚಿಂತೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ."
        },
        {
          "label": "ಮಧ್ಯಮ ಆತಂಕ (10–14)",
          "advice": "ಮಧ್ಯಮ ಆತಂಕವಿದೆ. ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ ಅಥವಾ Tele-MANAS (14416) ಗೆ ಕರೆ ಮಾಡಿ."
        },
        {
          "label": "ತೀವ್ರ ಆತಂಕ (15–21)",
          "advice": "ತೀವ್ರ ಆತಂಕವಿದೆ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಅಥವಾ Tele-MANAS 14416 ಪಡೆಯಿರಿ."
        }
      ]
    },
    "phq9": {
      "name": "ಖಿನ್ನತೆ ಪರೀಕ್ಷೆ (PHQ-9)",
      "shortName": "PHQ-9 ಖಿನ್ನತೆ",
      "badge": "9 ಪ್ರಶ್ನೆಗಳು • ಕಳೆದ 2 ವಾರಗಳು",
      "desc": "ಬೇಸರ, ಆಸಕ್ತಿಯ ಕೊರತೆ, ಆಯಾಸ ಮತ್ತು ನಿದ್ರೆ/ಹಸಿವಿನ ಬದಲಾವಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.",
      "timeframe": "ಕಳೆದ 2 ವಾರಗಳಲ್ಲಿ, ಈ ಕೆಳಗಿನ ಸಮಸ್ಯೆಗಳಿಂದ ನೀವು ಎಷ್ಟು ಬಾರಿ ತೊಂದರೆ ಅನುಭವಿಸಿದ್ದೀರಿ?",
      "options": [
        "ಖಂಡಿತ ಇಲ್ಲ (0)",
        "ಕೆಲವು ದಿನಗಳು (1)",
        "ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ದಿನಗಳು (2)",
        "ಬಹುತೇಕ ಪ್ರತಿದಿನ (3)"
      ],
      "questions": [
        "ಕೆಲಸಗಳಲ್ಲಿ ಕಡಿಮೆ ಆಸಕ್ತಿ ಅಥವಾ ಸಂತೋಷ",
        "ಬೇಸರ, ಖಿನ್ನತೆ ಅಥವಾ ಹತಾಶೆ ಅನುಭವಿಸುವುದು",
        "ನಿದ್ರೆ ಬರದಿರುವುದು ಅಥವಾ ಅತಿಯಾಗಿ ನಿದ್ರಿಸುವುದು",
        "ಆಯಾಸ ಅಥವಾ ಕಡಿಮೆ ಶಕ್ತಿ ಅನುಭವಿಸುವುದು",
        "ಹಸಿವಿಲ್ಲದಿರುವುದು ಅಥವಾ ಅತಿಯಾಗಿ ತಿನ್ನುವುದು",
        "ನಿಮ್ಮ ಬಗ್ಗೆ ಕೆಟ್ಟದಾಗಿ ಭಾವಿಸುವುದು — ಅಥವಾ ವಿಫಲರಾಗಿದ್ದೀರಿ ಎನಿಸುವುದು",
        "ಪತ್ರಿಕೆ ಓದುವಲ್ಲಿ ಅಥವಾ ಟಿವಿ ನೋಡುವಲ್ಲಿ ಏಕಾಗ್ರತೆ ಕಷ್ಟವಾಗುವುದು",
        "ಇತರರು ಗಮನಿಸುವಷ್ಟು ನಿಧಾನವಾಗಿ ನಡೆಯುವುದು/ಮಾತನಾಡುವುದು ಅಥವಾ ಅತಿಯಾಗಿ ಚಡಪಡಿಸಿ ಓಡಾಡುವುದು",
        "ಸಾಯುವುದೇ ಲೇಸು ಅಥವಾ ನಿಮಗೆ ನೀವೇ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಆಲೋಚನೆಗಳು"
      ],
      "bands": [
        {
          "label": "ಕನಿಷ್ಠ ಅಥವಾ ಇಲ್ಲ (0–4)",
          "advice": "ಲಕ್ಷಣಗಳು ಕನಿಷ್ಠವಾಗಿವೆ. ಸಮತೋಲಿತ ಆಹಾರ ಮತ್ತು ವಿಶ್ರಾಂತಿ ಮುಂದುವರಿಸಿ."
        },
        {
          "label": "ಸೌಮ್ಯ ಖಿನ್ನತೆ (5–9)",
          "advice": "ಸೌಮ್ಯ ಲಕ್ಷಣಗಳಿವೆ. ನಡಿಗೆ ಮತ್ತು ಕುಟುಂಬದೊಂದಿಗೆ ಮಾತುಕತೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ."
        },
        {
          "label": "ಮಧ್ಯಮ ಖಿನ್ನತೆ (10–14)",
          "advice": "ಮಧ್ಯಮ ಲಕ್ಷಣಗಳಿವೆ. ವೈದ್ಯರು ಅಥವಾ Tele-MANAS (14416) ಸಲಹೆ ಪಡೆಯಿರಿ."
        },
        {
          "label": "ಮಧ್ಯಮ-ತೀವ್ರ ಖಿನ್ನತೆ (15–19)",
          "advice": "ಶೀಘ್ರದಲ್ಲೇ ವೈದ್ಯರು ಅಥವಾ Tele-MANAS 14416 ಅನ್ನು ಸಂಪರ್ಕಿಸಿ."
        },
        {
          "label": "ತೀವ್ರ ಖಿನ್ನತೆ (20–27)",
          "advice": "ದಯವಿಟ್ಟು ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ ಮತ್ತು Tele-MANAS 14416 ಗೆ ಕರೆ ಮಾಡಿ."
        }
      ]
    },
    "who5": {
      "name": "ಯೋಗಕ್ಷೇಮ ಸೂಚ್ಯಂಕ (WHO-5)",
      "shortName": "WHO-5 ಯೋಗಕ್ಷೇಮ",
      "badge": "5 ಪ್ರಶ್ನೆಗಳು • ಕಳೆದ 2 ವಾರಗಳು",
      "desc": "ಸಕಾರಾತ್ಮಕ ಶಕ್ತಿ, ಶಾಂತಿ ಮತ್ತು ದೈನಂದಿನ ಆಸಕ್ತಿಯನ್ನು ಅಳೆಯುತ್ತದೆ.",
      "timeframe": "ಕಳೆದ ಎರಡು ವಾರಗಳಲ್ಲಿ ಪ್ರತಿ ಹೇಳಿಕೆಯ ಪ್ರಕಾರ ನೀವು ಹೇಗೆ ಭಾವಿಸಿದ್ದೀರಿ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "options": [
        "ಎಲ್ಲಾ ಸಮಯದಲ್ಲೂ (5)",
        "ಹೆಚ್ಚಿನ ಸಮಯ (4)",
        "ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಮಯ (3)",
        "ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಸಮಯ (2)",
        "ಕೆಲವು ಸಮಯ (1)",
        "ಎಂದಿಗೂ ಇಲ್ಲ (0)"
      ],
      "questions": [
        "ನಾನು ಸಂತೋಷದಿಂದ ಮತ್ತು ಉತ್ತಮ ಮನಃಸ್ಥಿತಿಯಲ್ಲಿ ಇದ್ದೆ",
        "ನಾನು ಶಾಂತವಾಗಿ ಮತ್ತು ಒತ್ತಡಮುಕ್ತವಾಗಿ ಇದ್ದೆ",
        "ನಾನು ಚುರುಕಾಗಿ ಮತ್ತು ಉತ್ಸಾಹಭರಿತನಾಗಿ ಇದ್ದೆ",
        "ಬೆಳಿಗ್ಗೆ ಉಲ್ಲಾಸದಿಂದ ಮತ್ತು ವಿಶ್ರಾಂತಿಯಿಂದ ಎಚ್ಚರಗೊಂಡೆ",
        "ನನ್ನ ದೈನಂದಿನ ಜೀವನ ನನಗೆ ಆಸಕ್ತಿದಾಯಕ ವಿಷಯಗಳಿಂದ ತುಂಬಿದೆ"
      ],
      "bands": [
        {
          "label": "ಉತ್ತಮ ಯೋಗಕ್ಷೇಮ (70–100%)",
          "advice": "ನಿಮ್ಮ ಮಾನಸಿಕ ಯೋಗಕ್ಷೇಮ ಬಲವಾಗಿದೆ. ಈ ಒಳ್ಳೆಯ ಅಭ್ಯಾಸಗಳನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ."
        },
        {
          "label": "ಮಧ್ಯಮ ಯೋಗಕ್ಷೇಮ (51–69%)",
          "advice": "ಮಧ್ಯಮ ಯೋಗಕ್ಷೇಮ. ವಿಶ್ರಾಂತಿ ಮತ್ತು ಮಾತುಕತೆಗೆ ಸಮಯ ನೀಡಿ."
        },
        {
          "label": "ಕಡಿಮೆಯಾದ ಯೋಗಕ್ಷೇಮ (29–50%)",
          "advice": "50% ಅಥವಾ ಕಡಿಮೆ ಅಂಕವು ಕಡಿಮೆ ಯೋಗಕ್ಷೇಮವನ್ನು ಸೂಚಿಸುತ್ತದೆ. PHQ-9 ಪರೀಕ್ಷಿಸಿ ಮತ್ತು Tele-MANAS (14416) ಜೊತೆ ಮಾತನಾಡಿ."
        },
        {
          "label": "ಕನಿಷ್ಠ ಯೋಗಕ್ಷೇಮ (0–28%)",
          "advice": "ದಯವಿಟ್ಟು ವೈದ್ಯರು ಅಥವಾ Tele-MANAS 14416 (ಉಚಿತ, 24×7) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ."
        }
      ]
    },
    "k10": {
      "name": "ಮಾನಸಿಕ ಒತ್ತಡ ಮಾಪಕ (K10)",
      "shortName": "K10 ಒತ್ತಡ",
      "badge": "10 ಪ್ರಶ್ನೆಗಳು • ಕಳೆದ 30 ದಿನಗಳು",
      "desc": "ಕಳೆದ ತಿಂಗಳ ಆಯಾಸ, ಆತಂಕ ಮತ್ತು ಮಾನಸಿಕ ಒತ್ತಡವನ್ನು ಅಳೆಯುತ್ತದೆ.",
      "timeframe": "ಕಳೆದ 30 ದಿನಗಳಲ್ಲಿ, ನೀವು ಎಷ್ಟು ಬಾರಿ ಹೀಗೆ ಭಾವಿಸಿದ್ದೀರಿ...",
      "options": [
        "ಎಂದಿಗೂ ಇಲ್ಲ (1)",
        "ಸ್ವಲ್ಪ ಸಮಯ (2)",
        "ಕೆಲವು ಸಮಯ (3)",
        "ಹೆಚ್ಚಿನ ಸಮಯ (4)",
        "ಎಲ್ಲಾ ಸಮಯದಲ್ಲೂ (5)"
      ],
      "questions": [
        "...ಯಾವುದೇ ಕಾರಣವಿಲ್ಲದೆ ದಣಿದಿದ್ದೀರಾ?",
        "...ಆತಂಕಗೊಂಡಿದ್ದೀರಾ?",
        "...ಯಾವುದರಿಂದಲೂ ಶಾಂತವಾಗದಷ್ಟು ಆತಂಕಗೊಂಡಿದ್ದೀರಾ?",
        "...ಹತಾಶರಾಗಿದ್ದೀರಾ?",
        "...ಚಡಪಡಿಕೆ ಅಥವಾ ಅಶಾಂತಿಯಿಂದ ಇದ್ದೀರಾ?",
        "...ಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗದಷ್ಟು ಚಡಪಡಿಸುತ್ತಿದ್ದೀರಾ?",
        "...ಖಿನ್ನರಾಗಿದ್ದೀರಾ?",
        "...ಪ್ರತಿಯೊಂದು ಕೆಲಸವೂ ತುಂಬಾ ಕಷ್ಟಕರವೆಂದು ಅನಿಸಿತೇ?",
        "...ಯಾವುದರಿಂದಲೂ ಸಂತೋಷಪಡದಷ್ಟು ದುಃಖಿತರಾಗಿದ್ದೀರಾ?",
        "...ನಿಮ್ಮನ್ನು ನಿಷ್ಪ್ರಯೋಜಕರೆಂದು ಭಾವಿಸಿದ್ದೀರಾ?"
      ],
      "bands": [
        {
          "label": "ಕಡಿಮೆ ಒತ್ತಡ — ಆರೋಗ್ಯಕರ (10–19)",
          "advice": "ಮಾನಸಿಕ ಒತ್ತಡ ಕಡಿಮೆ ಇದೆ. ಕೆಲಸ-ಜೀವನದ ಸಮತೋಲನ ಕಾಪಾಡಿಕೊಳ್ಳಿ."
        },
        {
          "label": "ಸೌಮ್ಯ ಮಾನಸಿಕ ಒತ್ತಡ (20–24)",
          "advice": "ಸೌಮ್ಯ ಒತ್ತಡವಿದೆ. ನಿದ್ರೆ ಮತ್ತು ವಿಶ್ರಾಂತಿಗೆ ಆದ್ಯತೆ ನೀಡಿ."
        },
        {
          "label": "ಮಧ್ಯಮ ಮಾನಸಿಕ ಒತ್ತಡ (25–29)",
          "advice": "ಮಧ್ಯಮ ಒತ್ತಡವಿದೆ. ವೈದ್ಯರು ಅಥವಾ Tele-MANAS (14416) ಸಲಹೆ ಪಡೆಯಿರಿ."
        },
        {
          "label": "ತೀವ್ರ ಮಾನಸಿಕ ಒತ್ತಡ (30–50)",
          "advice": "ತೀವ್ರ ಒತ್ತಡವಿದೆ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ಸಹಾಯ ಪಡೆಯಿರಿ ಅಥವಾ Tele-MANAS 14416 ಗೆ ಕರೆ ಮಾಡಿ."
        }
      ]
    }
  },
  "ml": {
    "ui": {
      "govTop": "ഭാരത സർക്കാർ • ആരോഗ്യ കുടുംബക്ഷേമ മന്ത്രാലയം",
      "langLabel": "ഭാഷ",
      "dayLabel": "പകൽ",
      "nightLabel": "രാത്രി",
      "headerTitle": "തൊഴിൽ ആരോഗ്യ വിഭാഗം",
      "headerSub": "AIIHPH, കൊൽക്കത്ത • ആരോഗ്യ കുടുംബക്ഷേമ മന്ത്രാലയം, ഭാരത സർക്കാർ",
      "backPortal": "ലാബ് പോർട്ടൽ",
      "backBanner": "ഡിസ്പ്ലേ ബാനർ",
      "footerText": "<strong>AI OHS ഇന്നൊവേഷൻ ലാബ്</strong> — തൊഴിലാളികളുടെ മാനസികാരോഗ്യ സ്വയം പരിശോധന • AIIH&amp;PH കൊൽക്കത്ത (MoHFW), RLI കൊൽക്കത്ത (DGOSH, MoLE), ഭാരത സർക്കാർ",
      "crisisTitle": "നിങ്ങൾ പ്രതിസന്ധിയിലാണോ അല്ലെങ്കിൽ സ്വയം ഉപദ്രവിക്കാൻ ചിന്തിക്കുന്നുണ്ടോ?",
      "crisisDesc": "ആരോഗ്യ കുടുംബക്ഷേമ മന്ത്രാലയത്തിന്റെ കീഴിൽ ഇന്ത്യയിലുടനീളം സൗജന്യ, രഹസ്യ, 24×7 മാനസികാരോഗ്യ സഹായം.",
      "crisisCallBtn": "ഇപ്പോൾ തന്നെ സഹായം തേടുക — Tele-MANAS 14416 വിളിക്കുക (സൗജന്യം, 24×7)",
      "crisisWebBtn": "Tele-MANAS പോർട്ടൽ സന്ദർശിക്കുക",
      "heroKicker": "തൊഴിലാളികളുടെ മാനസികാരോഗ്യവും ക്ഷേമവും • രഹസ്യ സ്വയം പരിശോധന",
      "heroTitle": "തൊഴിലാളികളുടെ മാനസികാരോഗ്യ സ്വയം പരിശോധന",
      "heroSubtitle": "അന്താരാഷ്ട്രതലത്തിൽ അംഗീകരിക്കപ്പെട്ട നാല് പരിശോധനാ മാർഗ്ഗങ്ങളിലൂടെ നിങ്ങളുടെ ഉത്കണ്ഠ, മാനസികാവസ്ഥ, ദൈനംദിന ക്ഷേമം, സമ്മർദ്ദം എന്നിവ രഹസ്യമായി പരിശോധിക്കുക.",
      "privacyBadge": "100% സ്വകാര്യം — നിങ്ങളുടെ ഉത്തരങ്ങൾ നിങ്ങളുടെ ഉപകരണത്തിൽ തന്നെ സുരക്ഷിതമായിരിക്കും",
      "snapshotTitle": "നിങ്ങളുടെ മാനസികാരോഗ്യ പരിശോധനാ നില",
      "completedLabel": "പൂർത്തിയായി",
      "notStartedLabel": "ആരംഭിക്കാൻ തയ്യാർ",
      "takeCheckBtn": "സ്വയം പരിശോധന തുടങ്ങുക",
      "retakeBtn": "വീണ്ടും പരിശോധിക്കുക",
      "submitBtn": "എന്റെ ഫലം കാണുക",
      "resetBtn": "ഉത്തരങ്ങൾ മായ്ക്കുക",
      "printBtn": "പ്രിന്റ് / സംഗ്രഹം സേവ് ചെയ്യുക",
      "answeredOf": "ഉത്തരം നൽകി",
      "unansweredAlert": "ഫലം കാണുന്നതിന് മുമ്പ് എല്ലാ ചോദ്യങ്ങൾക്കും ദയവായി ഉത്തരം നൽകുക.",
      "resultTitle": "നിങ്ങളുടെ സ്വയം പരിശോധനാ സംഗ്രഹം",
      "scoreLabel": "ആകെ സ്കോർ",
      "severityLabel": "പരിശോധനാ സൂചന",
      "guidanceLabel": "സഹായകരമായ അടുത്ത ഘട്ടങ്ങൾ",
      "disclaimerTitle": "പ്രധാന അറിയിപ്പ്",
      "disclaimerText": "ഈ സ്വയം പരിശോധനകൾ പ്രാഥമിക അവബോധത്തിന് മാത്രമുള്ളതാണ്, വൈദ്യശാസ്ത്രപരമായ രോഗനിർണയമല്ല. ദയവായി ഡോക്ടറെ സമീപിക്കുക.",
      "item9AlertTitle": "നിങ്ങൾ ഒറ്റയ്ക്കല്ല — ഉടനടി സഹായം ലഭ്യമാണ്",
      "item9AlertDesc": "സ്വയം ഉപദ്രവിക്കാനുള്ള ചിന്തകൾ നിങ്ങൾ സൂചിപ്പിച്ചിട്ടുണ്ട്. ദയവായി ഉടൻ Tele-MANAS 14416 (സൗജന്യം, 24×7) വിളിക്കുക അല്ലെങ്കിൽ ഡോക്ടറുമായി സംസാരിക്കുക."
    },
    "gad7": {
      "name": "ഉത്കണ്ഠാ പരിശോധന (GAD-7)",
      "shortName": "GAD-7 ഉത്കണ്ഠ",
      "badge": "7 ചോദ്യങ്ങൾ • കഴിഞ്ഞ 2 ആഴ്ച",
      "desc": "പൊതുവായ ഉത്കണ്ഠ, അസ്വസ്ഥത, അമിത ആശങ്ക, ജോലിസ്ഥലത്തെ സമ്മർദ്ദം എന്നിവ പരിശോധിക്കുന്നു.",
      "timeframe": "കഴിഞ്ഞ 2 ആഴ്ചയ്ക്കുള്ളിൽ താഴെ പറയുന്ന പ്രശ്നങ്ങൾ നിങ്ങളെ എത്ര തവണ അലട്ടിയിട്ടുണ്ട്?",
      "options": [
        "ഒരിക്കലുമില്ല (0)",
        "ചില ദിവസങ്ങൾ (1)",
        "പകുതിയിലധികം ദിവസങ്ങൾ (2)",
        "മിക്കവാറും എല്ലാ ദിവസവും (3)"
      ],
      "questions": [
        "പരിഭ്രാന്തി, ഉത്കണ്ഠ അല്ലെങ്കിൽ അസ്വസ്ഥത അനുഭവപ്പെടുക",
        "ആശങ്ക നിർത്താനോ നിയന്ത്രിക്കാനോ കഴിയാതെ വരിക",
        "വിവിധ കാര്യങ്ങളെക്കുറിച്ച് അമിതമായി ആശങ്കപ്പെടുക",
        "വിശ്രമിക്കാൻ ബുദ്ധിമുട്ട് അനുഭവപ്പെടുക",
        "അടങ്ങിയിരിക്കാൻ കഴിയാത്തവിധം അസ്വസ്ഥത ഉണ്ടാവുക",
        "വേഗത്തിൽ ദേഷ്യപ്പെടുകയോ അസ്വസ്ഥനാവുകയോ ചെയ്യുക",
        "എന്തോ അപകടം സംഭവിക്കാൻ പോകുന്നതുപോലെ ഭയം തോന്നുക"
      ],
      "bands": [
        {
          "label": "കുറഞ്ഞ ഉത്കണ്ഠ (0–4)",
          "advice": "ഉത്കണ്ഠ വളരെ കുറവാണ്. നല്ല ഉറക്കവും ചെറിയ ഇടവേളകളും തുടരുക."
        },
        {
          "label": "മിതമായ ചെറിയ ഉത്കണ്ഠ (5–9)",
          "advice": "നേരിയ ഉത്കണ്ഠയുണ്ട്. ആഴത്തിലുള്ള ശ്വസന വ്യായാമം ശീലിക്കുക."
        },
        {
          "label": "മിതമായ ഉത്കണ്ഠ (10–14)",
          "advice": "മിതമായ ഉത്കണ്ഠയുണ്ട്. ഡോക്ടറെ കാണുകയോ Tele-MANAS (14416) വിളിക്കുകയോ ചെയ്യുക."
        },
        {
          "label": "തീവ്രമായ ഉത്കണ്ഠ (15–21)",
          "advice": "തീവ്രമായ ഉത്കണ്ഠയുണ്ട്. ദയവായി ഉടൻ വൈദ്യസഹായമോ Tele-MANAS 14416 സേവനമോ തേടുക."
        }
      ]
    },
    "phq9": {
      "name": "വിഷാദ പരിശോധന (PHQ-9)",
      "shortName": "PHQ-9 വിഷാദം",
      "badge": "9 ചോദ്യങ്ങൾ • കഴിഞ്ഞ 2 ആഴ്ച",
      "desc": "വിഷാദം, താല്പര്യക്കുറവ്, ക്ഷീണം, ഉറക്കത്തിലും വിശപ്പിലുമുള്ള മാറ്റങ്ങൾ എന്നിവ പരിശോധിക്കുന്നു.",
      "timeframe": "കഴിഞ്ഞ 2 ആഴ്ചയ്ക്കുള്ളിൽ താഴെ പറയുന്ന പ്രശ്നങ്ങൾ നിങ്ങളെ എത്ര തവണ അലട്ടിയിട്ടുണ്ട്?",
      "options": [
        "ഒരിക്കലുമില്ല (0)",
        "ചില ദിവസങ്ങൾ (1)",
        "പകുതിയിലധികം ദിവസങ്ങൾ (2)",
        "മിക്കവാറും എല്ലാ ദിവസവും (3)"
      ],
      "questions": [
        "കാര്യങ്ങൾ ചെയ്യുന്നതിൽ താല്പര്യമോ സന്തോഷമോ കുറയുക",
        "വിഷാദവും നിരാശയും നിസ്സഹായതയും അനുഭവപ്പെടുക",
        "ഉറങ്ങാൻ ബുദ്ധിമുട്ട് അല്ലെങ്കിൽ അമിതമായി ഉറങ്ങുക",
        "ക്ഷീണം അല്ലെങ്കിൽ ഊർജ്ജക്കുറവ് അനുഭവപ്പെടുക",
        "വിശപ്പില്ലായ്മ അല്ലെങ്കിൽ അമിതമായി ഭക്ഷണം കഴിക്കുക",
        "സ്വന്തം കാര്യത്തിൽ മോശം തോന്നുക — പരാജയപ്പെട്ടതായി കരുതുക",
        "പത്രം വായിക്കുന്നതിലോ ടിവി കാണുന്നതിലോ ശ്രദ്ധ കേന്ദ്രീകരിക്കാൻ കഴിയാതിരിക്കുക",
        "മറ്റുള്ളവർ ശ്രദ്ധിക്കത്തക്കവിധം പതുക്കെ നടക്കുക/സംസാരിക്കുക അല്ലെങ്കിൽ അമിതമായി അസ്വസ്ഥനായി ചുറ്റിനടക്കുക",
        "മരിക്കുന്നതാണ് നല്ലത് അല്ലെങ്കിൽ സ്വയം മുറിവേൽപ്പിക്കാനുള്ള ചിന്തകൾ"
      ],
      "bands": [
        {
          "label": "വളരെ കുറവ് അല്ലെങ്കിൽ ഇല്ല (0–4)",
          "advice": "ലക്ഷണങ്ങൾ വളരെ കുറവാണ്. സമീകൃതാഹാരവും വിശ്രമവും തുടരുക."
        },
        {
          "label": "നേരിയ വിഷാദം (5–9)",
          "advice": "നേരിയ ലക്ഷണങ്ങളുണ്ട്. നടത്തവും കുടുംബാംഗങ്ങളുമായുള്ള സംസാരവും സഹായിക്കും."
        },
        {
          "label": "മിതമായ വിഷാദം (10–14)",
          "advice": "മിതമായ ലക്ഷണങ്ങളുണ്ട്. ഡോക്ടറെയോ Tele-MANAS (14416) സേവനത്തെയോ സമീപിക്കുക."
        },
        {
          "label": "മിതമായ-തീവ്ര വിഷാദം (15–19)",
          "advice": "വേഗം മാനസികാരോഗ്യ വിദഗ്ദ്ധനെയോ Tele-MANAS 14416 നെയോ ബന്ധപ്പെടുക."
        },
        {
          "label": "തീവ്ര വിഷാദം (20–27)",
          "advice": "ദയവായി ഉടൻ വൈദ്യസഹായം തേടുകയും Tele-MANAS 14416 വിളിക്കുകയും ചെയ്യുക."
        }
      ]
    },
    "who5": {
      "name": "ക്ഷേമ സൂചിക (WHO-5)",
      "shortName": "WHO-5 ക്ഷേമം",
      "badge": "5 ചോദ്യങ്ങൾ • കഴിഞ്ഞ 2 ആഴ്ച",
      "desc": "പോസിറ്റീവ് ഊർജ്ജം, ശാന്തത, ദൈനംദിന താല്പര്യം എന്നിവ അളക്കുന്നു.",
      "timeframe": "കഴിഞ്ഞ രണ്ടാഴ്ചയ്ക്കുള്ളിൽ ഓരോ പ്രസ്താവനയെയും കുറിച്ച് നിങ്ങൾക്ക് എങ്ങനെ തോന്നി എന്ന് തിരഞ്ഞെടുക്കുക.",
      "options": [
        "എല്ലാ സമയത്തും (5)",
        "മിക്ക സമയത്തും (4)",
        "പകുതിയിലധികം സമയവും (3)",
        "പകുതിയിൽ താഴെ സമയവും (2)",
        "ചില സമയങ്ങളിൽ (1)",
        "ഒരിക്കലുമില്ല (0)"
      ],
      "questions": [
        "ഞാൻ സന്തോഷത്തോടെയും നല്ല മാനസികാവസ്ഥയിലും ആയിരുന്നു",
        "ഞാൻ ശാന്തനും സമ്മർദ്ദരഹിതനുമായി അനുഭവപ്പെട്ടു",
        "ഞാൻ ഉന്മേഷവാനും ഊർജ്ജസ്വലനുമായി അനുഭവപ്പെട്ടു",
        "രാവിലെ ഉണരുമ്പോൾ ഉന്മേഷവും വിശ്രമവും അനുഭവപ്പെട്ടു",
        "എന്റെ ദൈനംദിന ജീവിതം എനിക്ക് താല്പര്യമുള്ള കാര്യങ്ങളാൽ നിറഞ്ഞിരുന്നു"
      ],
      "bands": [
        {
          "label": "ഉയർന്ന ക്ഷേമം (70–100%)",
          "advice": "നിങ്ങളുടെ മാനസിക ക്ഷേമം മികച്ചതാണ്. ഈ നല്ല ശീലങ്ങൾ തുടരുക."
        },
        {
          "label": "മിതമായ ക്ഷേമം (51–69%)",
          "advice": "മിതമായ ക്ഷേമം. വിശ്രമത്തിനും സംഭാഷണങ്ങൾക്കും സമയം കണ്ടെത്തുക."
        },
        {
          "label": "കുറഞ്ഞ ക്ഷേമം (29–50%)",
          "advice": "50% അല്ലെങ്കിൽ കുറഞ്ഞ സ്കോർ കുറഞ്ഞ ക്ഷേമത്തെ സൂചിപ്പിക്കുന്നു. PHQ-9 പരിശോധിക്കുകയും Tele-MANAS (14416) വിളിക്കുകയും ചെയ്യുക."
        },
        {
          "label": "വളരെ കുറഞ്ഞ ക്ഷേമം (0–28%)",
          "advice": "ദയവായി ഡോക്ടറെയോ Tele-MANAS 14416 (സൗജന്യം, 24×7) നെയോ ബന്ധപ്പെടുക."
        }
      ]
    },
    "k10": {
      "name": "മാനസിക ക്ലേശ സ്കെയിൽ (K10)",
      "shortName": "K10 സമ്മർദ്ദം",
      "badge": "10 ചോദ്യങ്ങൾ • കഴിഞ്ഞ 30 ദിവസം",
      "desc": "കഴിഞ്ഞ മാസത്തെ ക്ഷീണം, പരിഭ്രാന്തി, മാനസിക സമ്മർദ്ദം എന്നിവ വിലയിരുത്തുന്നു.",
      "timeframe": "കഴിഞ്ഞ 30 ദിവസത്തിനുള്ളിൽ, നിങ്ങൾക്ക് എത്ര തവണ ഇങ്ങനെ തോന്നി...",
      "options": [
        "ഒരിക്കലുമില്ല (1)",
        "അല്പസമയം (2)",
        "ചില സമയങ്ങളിൽ (3)",
        "മിക്ക സമയത്തും (4)",
        "എല്ലാ സമയത്തും (5)"
      ],
      "questions": [
        "...കാരണമില്ലാതെ ക്ഷീണിതനായിരുന്നു?",
        "...പരിഭ്രാന്തനായിരുന്നു?",
        "...ഒന്നിനും ശാന്തമാക്കാൻ കഴിയാത്തത്ര പരിഭ്രാന്തനായിരുന്നു?",
        "...നിരാശനായിരുന്നു?",
        "...അസ്വസ്ഥനും അശാന്തനുമായിരുന്നു?",
        "...അടങ്ങിയിരിക്കാൻ കഴിയാത്തത്ര അസ്വസ്ഥനായിരുന്നു?",
        "...വിഷാദത്തിലായിരുന്നു?",
        "...എല്ലാം വളരെ പ്രയാസകരമായി തോന്നിയോ?",
        "...ഒന്നിനും സന്തോഷിപ്പിക്കാൻ കഴിയാത്തത്ര ദുഃഖിതനായിരുന്നു?",
        "...നിങ്ങളെത്തന്നെ വിലയില്ലാത്തവനായി കരുതിയിരുന്നോ?"
      ],
      "bands": [
        {
          "label": "കുറഞ്ഞ സമ്മർദ്ദം — സുഖം (10–19)",
          "advice": "മാനസിക സമ്മർദ്ദം കുറവാണ്. തൊഴിൽ-ജീവിത സന്തുലിതാവസ്ഥ നിലനിർത്തുക."
        },
        {
          "label": "നേരിയ മാനസിക സമ്മർദ്ദം (20–24)",
          "advice": "നേരിയ സമ്മർദ്ദമുണ്ട്. ഉറക്കത്തിനും വിശ്രമത്തിനും മുൻഗണന നൽകുക."
        },
        {
          "label": "മിതമായ മാനസിക സമ്മർദ്ദം (25–29)",
          "advice": "മിതമായ സമ്മർദ്ദമുണ്ട്. ഡോക്ടറെയോ Tele-MANAS (14416) നെയോ സമീപിക്കുക."
        },
        {
          "label": "തീവ്ര മാനസിക സമ്മർദ്ദം (30–50)",
          "advice": "തീവ്ര സമ്മർദ്ദമുണ്ട്. ദയവായി ഉടൻ സഹായം തേടുക അല്ലെങ്കിൽ Tele-MANAS 14416 വിളിക്കുക."
        }
      ]
    }
  },
  "mni": {
    "ui": {
      "govTop": "ভারত সরকার • হকশেল অমসুং ইমুং-মনুং য়াইফ-থৌরাং মন্ত্রালয়",
      "langLabel": "লোল",
      "dayLabel": "নুংথিল",
      "nightLabel": "অহিং",
      "headerTitle": "শিন্মীগী হকশেল বিভাগ",
      "headerSub": "AIIHPH, কলকাতা • হকশেল অমসুং ইমুং-মনুং য়াইফ-থৌরাং মন্ত্রালয়, ভারত সরকার",
      "backPortal": "ল্যাব পোর্তেল",
      "backBanner": "দিসপ্লে ব্যানর",
      "footerText": "<strong>AI OHS ইনোভেসন ল্যাব</strong> — শিন্মীগী পুক্নিংগী হকশেল ইশানা-য়েংশিনবা • AIIH&amp;PH কলকাতা (MoHFW) অমসুং RLI কলকাতা (DGOSH, MoLE), ভারত সরকার",
      "crisisTitle": "অদোম অৱাবা তারব্রা নত্ত্রগা ইশাবু অমাংবা তৌনবা খল্লিব্রা?",
      "crisisDesc": "হকশেল অমসুং ইমুং-মনুং য়াইফ-থৌরাং মন্ত্রালয়গী মখাদা ভারত পুম্বদা লেম্না, অরোনবা ওইনা, 24×7 পুক্নিংগী হকশেল মতেং।",
      "crisisCallBtn": "হৌজিক মতেং লৌবীয়ু — Tele-MANAS 14416 দা কোল তৌবীয়ু (লেম্না, 24×7)",
      "crisisWebBtn": "Tele-MANAS পোর্তেলদা চংবীয়ু",
      "heroKicker": "শিন্মীগী পুক্নিংগী হকশেল অমসুং নুংঙাইবা • অরোনবা ইশানা-য়েংশিনবা",
      "heroTitle": "শিন্মীগী পুক্নিংগী হকশেল ইশানা-য়েংশিনবা",
      "heroSubtitle": "মালমগী ওইনা শকখঙলবা থৌওং মরিগী মখাদা অদোমগী অকিবা, পুক্নিংগী মওং, নোংমগী নুংঙাইবা অমসুং প্রেসর ইশানা য়েংশিনবীয়ু।",
      "privacyBadge": "100% লনাই — অদোমগী পাউখুমশিং অদোমগী দিভাইস খক্তদা লৈগনি",
      "snapshotTitle": "অদোমগী য়েংশিনবগী ফিভম",
      "completedLabel": "লোইশিল্লে",
      "notStartedLabel": "হৌদোক্নবা শেম-শারে",
      "takeCheckBtn": "ইশানা-য়েংশিনবা হৌদোকউ",
      "retakeBtn": "অমুক হন্না য়েংশিল্লু",
      "submitBtn": "ঐগী ফল উহল্লু",
      "resetBtn": "পাউখুমশিং শেংদোকউ",
      "printBtn": "প্রিন্ত / শম্লপ্পা তুংশিল্লু",
      "answeredOf": "পাউখুম পীরে",
      "unansweredAlert": "ফল য়েংদ্রিঙৈদা চানবীদুনা ৱাহং পুম্নমক্কী পাউখুম পীবীয়ু।",
      "resultTitle": "অদোমগী ইশানা-য়েংশিনবগী শম্লপ্পা",
      "scoreLabel": "অপুনবা মশিং",
      "severityLabel": "য়েংশিনবগী খুদম",
      "guidanceLabel": "মতেং পাংগদবা মথংগী খোঙথাং",
      "disclaimerTitle": "মরুওইবা খঙহনবা",
      "disclaimerText": "ইশানা-য়েংশিনবা অসি খঙহনবগী মতেং খক্তনি, দাক্তরগী লায়েং নত্তে। চানবীদুনা দাক্তরদা তানবীয়ু।",
      "item9AlertTitle": "অদোম ইথন্তা নত্তে — খুদক্তা মতেং ফংলি",
      "item9AlertDesc": "অদোম্না ইশাবু অমাংবা তৌনবা ৱাখল উৎখ্রে। চানবীদুনা খুদক্তা Tele-MANAS 14416 (লেম্না, 24×7) দা কোল তৌবীয়ু নত্ত্রগা দাক্তরগা ৱারী শানবীয়ু।"
    },
    "gad7": {
      "name": "অকিবা/চিন্তা য়েংশিনবা (GAD-7)",
      "shortName": "GAD-7 চিন্তা",
      "badge": "ৱাহং 7 • হৌখিবা চয়োল 2",
      "desc": "চিন্তা, পুক্নিং ইংথদবা অমসুং শিনফমগী প্রেসর য়েংশিল্লি।",
      "timeframe": "হৌখিবা চয়োল 2 দা মখাগী অৱাবশিং অসিনা অদোমবু কয়ামুক অৱাবা পীখিবগে?",
      "options": [
        "অমত্তা নত্তে (0)",
        "নুমিৎ খরা (1)",
        "তংখাইদগী হেনবা নুমিৎ (2)",
        "নোংমগী ওইনা (3)"
      ],
      "questions": [
        "পুক্নিং খঙদবা, চিন্তা নত্ত্রগা প্রেসর ফাওবা",
        "চিন্তাবু থিংবা নত্ত্রগা লাকশিনবা ঙমদবা",
        "তোঙান-তোঙানবা ৱাফমদা য়াম্না চিন্তা তৌবা",
        "পোত্থাবদা অৱাবা থোকপা",
        "ইংথনা ফমদুনা লৈবা ঙমদবা মখৈ খঙদবা",
        "লাইনা শাওবা নত্ত্রগা চিকপা",
        "ফত্তবা খর থোক্কনি হায়না অকিবা ফাওবা"
      ],
      "bands": [
        {
          "label": "খ্বাইদগী নেম্বা চিন্তা (0–4)",
          "advice": "চিন্তা য়াম্না নেম্মি। অফবা তুম্বা অমসুং থবক মক্তা পোত্থাবা চত্থবীয়ু।"
        },
        {
          "label": "অতেনবা চিন্তা (5–9)",
          "advice": "চিন্তা খর লৈরি। লুনা শ্বর হোনবা অমসুং অৱাবা ফোঙদোকপা মতেং ওইগনি।"
        },
        {
          "label": "ময়াই ওইবা চিন্তা (10–14)",
          "advice": "ময়াই ওইবা চিন্তা লৈরি। দাক্তর উনবীয়ু নত্ত্রগা Tele-MANAS (14416) দা কোল তৌবীয়ু।"
        },
        {
          "label": "অকনবা চিন্তা (15–21)",
          "advice": "অকনবা চিন্তা লৈরি। চানবীদুনা থুনা দাক্তর নত্ত্রগা Tele-MANAS 14416 গী মতেং লৌবীয়ু।"
        }
      ]
    },
    "phq9": {
      "name": "পুক্নিং শোন্থবা য়েংশিনবা (PHQ-9)",
      "shortName": "PHQ-9 পুক্নিং শোন্থবা",
      "badge": "ৱাহং 9 • হৌখিবা চয়োল 2",
      "desc": "পুক্নিং নুংঙাইতবা, পামদবা, চোকথবা অমসুং তুম্বা/চাকচাবগী হোংবা য়েংশিল্লি।",
      "timeframe": "হৌখিবা চয়োল 2 দা মখাগী অৱাবশিং অসিনা অদোমবু কয়ামুক অৱাবা পীখিবগে?",
      "options": [
        "অমত্তা নত্তে (0)",
        "নুমিৎ খরা (1)",
        "তংখাইদগী হেনবা নুমিৎ (2)",
        "নোংমগী ওইনা (3)"
      ],
      "questions": [
        "থবক তৌবদা পামদবা নত্ত্রগা হরাওবা ৱাৎপা",
        "পুক্নিং নুংঙাইতবা, শোন্থবা নত্ত্রগা আশা মাঙবা",
        "তুম্বা ঙমদবা নত্ত্রগা হেন্না তুম্বা",
        "চোকথবা নত্ত্রগা শক্তি ৱাৎপা ফাওবা",
        "চাক চানিংদবা নত্ত্রগা হেন্না চাবা",
        "ইশাগী মরমদা ফত্তবা খনবা নত্ত্রগা মাইপাকত্রে হায়না ফাওবা",
        "পাউচে পাবা নত্ত্রগা টিভি য়েংবদা পুক্নিং চংবা ঙমদবা",
        "অতোপ্পনা উনবা য়াম্না তপ্না চৎপা/ৱা ঙাংবা নত্ত্রগা য়াম্না খঙদনা কোইচৎ চৎপা",
        "শিবনা ফৈ নত্ত্রগা ইশাবু অমাংবা তৌনবা খনবা"
      ],
      "bands": [
        {
          "label": "খ্বাইদগী নেম্বা নত্ত্রগা লৈতে (0–4)",
          "advice": "খুদম নেম্মি। চাং নাইনা পোত্থাবা অমসুং অফবা চিঞ্জাক চাবা চত্থবীয়ু।"
        },
        {
          "label": "অতেনবা পুক্নিং শোন্থবা (5–9)",
          "advice": "খুদম খর লৈরি। চৎপা অমসুং ইমুংগা ৱারী শানবা কান্নগনি।"
        },
        {
          "label": "ময়াই ওইবা পুক্নিং শোন্থবা (10–14)",
          "advice": "ময়াই ওইবা খুদম লৈরি। দাক্তর নত্ত্রগা Tele-MANAS (14416) দা তানবীয়ু।"
        },
        {
          "label": "ময়াই-অকনবা পুক্নিং শোন্থবা (15–19)",
          "advice": "থুনা দাক্তর নত্ত্রগা Tele-MANAS 14416 গা পাউ ফাওনবীয়ু।"
        },
        {
          "label": "অকনবা পুক্নিং শোন্থবা (20–27)",
          "advice": "চানবীদুনা খুদক্তা লায়েং লৌবীয়ু অমসুং Tele-MANAS 14416 দা কোল তৌবীয়ু।"
        }
      ]
    },
    "who5": {
      "name": "নুংঙাইবগী ইন্দেক্স (WHO-5)",
      "shortName": "WHO-5 নুংঙাইবা",
      "badge": "ৱাহং 5 • হৌখিবা চয়োল 2",
      "desc": "অফবা পুক্নিংগী শক্তি, ইংথবা অমসুং নোংমগী পাম্বা ওল্লি।",
      "timeframe": "হৌখিবা চয়োল অনিসিদা মখাগী ৱাহৈশিং অসিগী মতুং ইন্না অদোম্না করম ফাওখিবগে খনবীয়ু।",
      "options": [
        "মতম পুম্নমক্তা (5)",
        "অয়াম্বা মতম (4)",
        "তংখাইদগী হেনবা মতম (3)",
        "তংখাইদগী হন্থবা মতম (2)",
        "মতম খরা (1)",
        "কৈদৌনুংদা নত্তে (0)"
      ],
      "questions": [
        "ঐ হরাও-তয়াম্বা অমসুং অফবা পুক্নিংগা লোয়ননা ফাওই",
        "ঐ ইংথবা অমসুং প্রেসর লৈতবা ফাওই",
        "ঐ এক্তিব অমসুং থৌনা ফাবা ফাওই",
        "অয়ুক হৌগৎপদা অনৌবা অমসুং পোত্থারবা ফাওই",
        "ঐগী নোংমগী পুন্সি ঐনা পাম্বা পোৎশকশিংনা থল্লি"
      ],
      "bands": [
        {
          "label": "ৱাংবা নুংঙাইবা (70–100%)",
          "advice": "অদোমগী পুক্নিংগী নুংঙাইবা মপাঙ্গল কনখৎলি। অফবা লমচৎ অসি থম্মু।"
        },
        {
          "label": "ময়াই ওইবা নুংঙাইবা (51–69%)",
          "advice": "ময়াই ওইবা নুংঙাইবা। পোত্থাবা অমসুং ৱারী শানবদা মতম পীয়ু।"
        },
        {
          "label": "হন্থরবা নুংঙাইবা (29–50%)",
          "advice": "50% নত্ত্রগা মখাদা লৈবা মশিংনা নুংঙাইবা হন্থবা তাক্লি। PHQ-9 য়েংশিল্লু অমসুং Tele-MANAS (14416) দা কোল তৌ।"
        },
        {
          "label": "নেম্বা নুংঙাইবা (0–28%)",
          "advice": "চানবীদুনা দাক্তর নত্ত্রগা Tele-MANAS 14416 (লেম্না, 24×7) দা পাউ ফাওনবীয়ু।"
        }
      ]
    },
    "k10": {
      "name": "পুক্নিংগী অৱাবা স্কেল (K10)",
      "shortName": "K10 প্রেসর",
      "badge": "ৱাহং 10 • হৌখিবা নুমিৎ 30",
      "desc": "হৌখিবা থাগী চোকথবা, অকিবা অমসুং পুক্নিংগী প্রেসর য়েংশিল্লি।",
      "timeframe": "হৌখিবা নুমিৎ 30 দা, অদোম্না কয়া রক অসুম্না ফাওখিবগে...",
      "options": [
        "কৈদৌনুংদা নত্তে (1)",
        "খরা মতম (2)",
        "মতম খরা (3)",
        "অয়াম্বা মতম (4)",
        "মতম পুম্নমক্তা (5)"
      ],
      "questions": [
        "...মরম লৈতনা চোকথরম্মি?",
        "...অকিবা নত্ত্রগা খঙদবা ফাওরম্মি?",
        "...করিমত্তনা ইংথহনবা ঙমদবা মখৈ খঙদরম্মি?",
        "...আশা মাঙবা ফাওরম্মি?",
        "...ইংথদবা নত্ত্রগা চংথ-চৎপা ফাওরম্মি?",
        "...ইংথনা ফমদুনা লৈবা ঙমদবা মখৈ চংথরম্মি?",
        "...পুক্নিং শোন্থরম্মি?",
        "...থবক পুম্নমক য়াম্না ৱানা ফাওরম্মি?",
        "...করিমত্তনা হরাওহনবা ঙমদবা মখৈ নুংঙাইতরম্মি?",
        "...ইশাবু কান্নদবা ওইনা খনরম্মি?"
      ],
      "bands": [
        {
          "label": "নেম্বা প্রেসর — ফৈ (10–19)",
          "advice": "পুক্নিংগী প্রেসর নেম্মি। থবক অমসুং পুন্সিগী মান্নবা থম্বীয়ু।"
        },
        {
          "label": "অতেনবা প্রেসর (20–24)",
          "advice": "প্রেসর খর লৈরি। তুম্বা অমসুং পোত্থাবদা মিৎয়েং চংবীয়ু।"
        },
        {
          "label": "ময়াই ওইবা প্রেসর (25–29)",
          "advice": "ময়াই ওইবা প্রেসর লৈরি। দাক্তর নত্ত্রগা Tele-MANAS (14416) গা ৱারী শানবীয়ু।"
        },
        {
          "label": "অকনবা প্রেসর (30–50)",
          "advice": "অকনবা প্রেসর লৈরি। চানবীদুনা খুদক্তা মতেং লৌবীয়ু নত্ত্রগা Tele-MANAS 14416 দা কোল তৌবীয়ু।"
        }
      ]
    }
  },
  "sat": {
    "ui": {
      "govTop": "ᱥᱤᱧᱚᱛ ᱥᱚᱨᱠᱟᱨ • ᱥᱟᱶᱟᱨ ᱟᱨ ᱜᱷᱟᱨᱚᱸᱡᱽ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱢᱚᱱᱛᱨᱟᱞᱚᱭ",
      "langLabel": "ᱯᱟᱹᱨᱥᱤ",
      "dayLabel": "ᱥᱤᱧ",
      "nightLabel": "ᱧᱤᱫᱟᱹ",
      "headerTitle": "ᱠᱟᱹᱢᱤ ᱥᱟᱶᱟᱨ ᱵᱤᱵᱷᱟᱜᱽ",
      "headerSub": "AIIHPH, ᱠᱚᱞᱠᱟᱛᱟ • ᱥᱟᱶᱟᱨ ᱟᱨ ᱜᱷᱟᱨᱚᱸᱡᱽ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱢᱚᱱᱛᱨᱟᱞᱚᱭ, ᱥᱤᱧᱚᱛ ᱥᱚᱨᱠᱟᱨ",
      "backPortal": "ᱞᱮᱵᱽ ᱯᱚᱨᱴᱟᱞ",
      "backBanner": "ᱰᱤᱥᱯᱞᱮ ᱵᱮᱱᱟᱨ",
      "footerText": "<strong>AI OHS ᱤᱱᱚᱵᱷᱮᱥᱚᱱ ᱞᱮᱵᱽ</strong> — ᱠᱟᱹᱢᱤᱭᱟᱹ ᱢᱚᱱᱮ ᱥᱟᱶᱟᱨ ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ • AIIH&amp;PH ᱠᱚᱞᱠᱟᱛᱟ (MoHFW) ᱟᱨ RLI ᱠᱚᱞᱠᱟᱛᱟ (DGOSH, MoLE), ᱥᱤᱧᱚᱛ ᱥᱚᱨᱠᱟᱨ",
      "crisisTitle": "ᱟᱢ ᱫᱚ ᱥᱚᱝᱠᱚᱴ ᱨᱮ ᱢᱮᱱᱟᱢᱟ ᱥᱮ ᱱᱤᱡᱮ ᱜᱷᱟᱹᱞᱚᱜ ᱨᱮᱱᱟᱜ ᱮᱢ ᱩᱭᱦᱟᱹᱨᱮᱫᱟ?",
      "crisisDesc": "ᱥᱟᱶᱟᱨ ᱟᱨ ᱜᱷᱟᱨᱚᱸᱡᱽ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱢᱚᱱᱛᱨᱟᱞᱚᱭ ᱦᱚᱛᱮᱛᱮ ᱜᱚᱴᱟ ᱥᱤᱧᱚᱛ ᱨᱮ ᱵᱤᱱᱟᱹ ᱠᱷᱚᱨᱚᱪ, ᱩᱠᱩ, 24×7 ᱢᱚᱱᱮ ᱥᱟᱶᱟᱨ ᱜᱚᱲᱚ।",
      "crisisCallBtn": "ᱱᱤᱛᱚᱜ ᱜᱚᱲᱚ ᱦᱟᱛᱟᱣ ᱢᱮ — Tele-MANAS 14416 ᱨᱮ ᱠᱚᱞ ᱢᱮ (ᱵᱤᱱᱟᱹ ᱠᱷᱚᱨᱚᱪ, 24×7)",
      "crisisWebBtn": "Tele-MANAS ᱯᱚᱨᱴᱟᱞ ᱧᱮᱞ ᱢᱮ",
      "heroKicker": "ᱠᱟᱹᱢᱤᱭᱟᱹ ᱢᱚᱱᱮ ᱥᱟᱶᱟᱨ ᱟᱨ ᱵᱷᱟᱹᱞᱟᱹᱭ • ᱩᱠᱩ ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ",
      "heroTitle": "ᱠᱟᱹᱢᱤᱭᱟᱹ ᱢᱚᱱᱮ ᱥᱟᱶᱟᱨ ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ",
      "heroSubtitle": "ᱯᱩᱱᱭᱟᱹ ᱢᱟᱱᱚᱛ ᱵᱤᱰᱟᱹᱣ ᱥᱟᱯᱟᱵᱽ ᱛᱮ ᱟᱢᱟᱜ ᱪᱤᱱᱛᱟᱹ, ᱢᱚᱱᱮ ᱚᱵᱚᱥᱛᱷᱟ, ᱫᱤᱱᱟᱹᱢ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱟᱨ ᱛᱟᱱᱟᱣ ᱱᱤᱡᱮ ᱵᱤᱰᱟᱹᱣ ᱢᱮ᱾",
      "privacyBadge": "100% ᱱᱤᱡᱮᱨᱟᱜ — ᱟᱢᱟᱜ ᱛᱮᱞᱟ ᱠᱚ ᱟᱢᱟᱜ ᱰᱤᱵᱷᱟᱭᱤᱥ ᱨᱮᱜᱮ ᱛᱟᱦᱮᱸᱱᱟ",
      "snapshotTitle": "ᱟᱢᱟᱜ ᱢᱚᱱᱮ ᱥᱟᱶᱟᱨ ᱵᱤᱰᱟᱹᱣ ᱦᱟᱞᱚᱛ",
      "completedLabel": "ᱯᱩᱨᱟᱹᱣ ᱮᱱᱟ",
      "notStartedLabel": "ᱮᱛᱚᱦᱚᱵ ᱞᱟᱹᱜᱤᱫ ᱛᱮᱭᱟᱨ",
      "takeCheckBtn": "ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ ᱮᱛᱚᱦᱚᱵ ᱢᱮ",
      "retakeBtn": "ᱟᱨᱦᱚᱸ ᱵᱤᱰᱟᱹᱣ ᱢᱮ",
      "submitBtn": "ᱤᱧᱟᱜ ᱚᱨᱡᱚ ᱧᱮᱞ ᱢᱮ",
      "resetBtn": "ᱛᱮᱞᱟ ᱢᱮᱴᱟᱣ ᱢᱮ",
      "printBtn": "ᱯᱨᱤᱱᱴ / ᱥᱟᱨᱟᱝᱥ ᱥᱟᱧᱪᱟᱣ ᱢᱮ",
      "answeredOf": "ᱛᱮᱞᱟ ᱮᱢ ᱮᱱᱟ",
      "unansweredAlert": "ᱚᱨᱡᱚ ᱧᱮᱞ ᱞᱟᱦᱟ ᱨᱮ ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱡᱚᱛᱚ ᱠᱩᱠᱞᱤ ᱨᱮᱱᱟᱜ ᱛᱮᱞᱟ ᱮᱢ ᱢᱮ᱾",
      "resultTitle": "ᱟᱢᱟᱜ ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ ᱥᱟᱨᱟᱝᱥ",
      "scoreLabel": "ᱡᱚᱛᱚ ᱮᱞ",
      "severityLabel": "ᱵᱤᱰᱟᱹᱣ ᱪᱤᱱᱦᱟᱹ",
      "guidanceLabel": "ᱜᱚᱲᱚ ᱞᱟᱹᱜᱤᱫ ᱛᱟᱭᱚᱢ ᱠᱟᱹᱢᱤ",
      "disclaimerTitle": "ᱞᱟᱹᱠᱛᱤᱭᱟᱱ ᱥᱩᱪᱱᱟ",
      "disclaimerText": "ᱱᱚᱣᱟ ᱱᱤᱡᱮ-ᱵᱤᱰᱟᱹᱣ ᱫᱚ ᱥᱮᱪᱮᱫ ᱟᱨ ᱵᱟᱰᱟᱭ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱱᱟ, ᱨᱟᱱ ᱰᱟᱠᱛᱚᱨᱤ ᱵᱟᱝ ᱠᱟᱱᱟ᱾ ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱰᱟᱠᱛᱚᱨ ᱥᱟᱶ ᱥᱚᱞᱦᱟ ᱢᱮ᱾",
      "item9AlertTitle": "ᱟᱢ ᱮᱠᱞᱟ ᱵᱟᱹᱱᱩᱜ ᱢᱮᱭᱟ — ᱞᱚᱜᱚᱱ ᱜᱚᱲᱚ ᱧᱟᱢᱚᱜᱼᱟ",
      "item9AlertDesc": "ᱟᱢ ᱱᱤᱡᱮ ᱜᱷᱟᱹᱞᱚᱜ ᱨᱮᱱᱟᱜ ᱩᱭᱦᱟᱹᱨ ᱮᱢ ᱥᱚᱫᱚᱨ ᱟᱠᱟᱫᱟ᱾ ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱞᱚᱜᱚᱱ Tele-MANAS 14416 (24×7) ᱨᱮ ᱠᱚᱞ ᱢᱮ ᱥᱮ ᱰᱟᱠᱛᱚᱨ ᱥᱟᱶ ᱨᱚᱲ ᱢᱮ᱾"
    },
    "gad7": {
      "name": "ᱪᱤᱱᱛᱟᱹ ᱵᱤᱰᱟᱹᱣ (GAD-7)",
      "shortName": "GAD-7 ᱪᱤᱱᱛᱟᱹ",
      "badge": "7 ᱠᱩᱠᱞᱤ • ᱯᱟᱨᱚᱢ 2 ᱦᱟᱯᱛᱟ",
      "desc": "ᱥᱟᱫᱷᱟᱨᱚᱱ ᱪᱤᱱᱛᱟᱹ, ᱟᱠᱩᱞ-ᱵᱟᱠᱩᱞ ᱟᱨ ᱠᱟᱹᱢᱤ ᱛᱟᱱᱟᱣ ᱵᱤᱰᱟᱹᱣ ᱮᱫᱟᱭ᱾",
      "timeframe": "ᱯᱟᱨᱚᱢ 2 ᱦᱟᱯᱛᱟ ᱨᱮ ᱞᱟᱛᱟᱨ ᱨᱮᱱᱟᱜ ᱮᱴᱠᱮᱴᱚᱬᱮ ᱛᱮ ᱟᱢ ᱛᱤᱱᱟᱹᱜ ᱫᱷᱟᱣ ᱮᱢ ᱦᱟᱨᱠᱮᱛ ᱟᱠᱟᱱᱟ?",
      "options": [
        "ᱛᱤᱥ ᱦᱚᱸ ᱵᱟᱝ (0)",
        "ᱛᱤᱱᱟᱹᱜ ᱜᱟᱱ ᱢᱟᱦᱟᱸ (1)",
        "ᱟᱫᱷᱟ ᱠᱷᱚᱱ ᱵᱟᱹᱲᱛᱤ ᱢᱟᱦᱟᱸ (2)",
        "ᱥᱟᱱᱟᱢ ᱫᱤᱱ ᱞᱮᱠᱟ (3)"
      ],
      "questions": [
        "ᱟᱠᱩᱞ-ᱵᱟᱠᱩᱞ, ᱪᱤᱱᱛᱟᱹ ᱥᱮ ᱛᱟᱱᱟᱣ ᱵᱩᱡᱷᱟᱹᱣ",
        "ᱪᱤᱱᱛᱟᱹ ᱵᱟᱝ ᱛᱷᱤᱨ ᱫᱟᱲᱮᱭᱟᱜ ᱥᱮ ᱥᱟᱢᱲᱟᱣ ᱵᱟᱝ ᱫᱟᱲᱮᱭᱟᱜ",
        "ᱮᱴᱟᱜ ᱮᱴᱟᱜ ᱠᱟᱛᱷᱟ ᱤᱫᱤ ᱠᱟᱛᱮ ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱪᱤᱱᱛᱟᱹ",
        "ᱡᱤᱨᱟᱹᱣ ᱦᱟᱛᱟᱣ ᱨᱮ ᱠᱚᱥᱴᱚ",
        "ᱱᱩᱱᱟᱹᱜ ᱟᱠᱩᱞ ᱡᱮ ᱛᱷᱤᱨ ᱠᱟᱛᱮ ᱫᱩᱲᱩᱵ ᱢᱩᱥᱠᱤᱞ",
        "ᱟᱞᱜᱟ ᱛᱮ ᱨᱟᱹᱜᱤ ᱥᱮ ᱠᱷᱤᱥᱤᱭᱟᱹᱣ",
        "ᱡᱟᱦᱟᱸᱱᱟᱜ ᱵᱟᱹᱲᱤᱡ ᱦᱩᱭᱩᱜ ᱞᱮᱠᱟ ᱵᱚᱛᱚᱨ"
      ],
      "bands": [
        {
          "label": "ᱠᱚᱢ ᱪᱤᱱᱛᱟᱹ (0–4)",
          "advice": "ᱪᱤᱱᱛᱟᱹ ᱟᱹᱰᱤ ᱠᱚᱢ ᱜᱮᱭᱟ᱾ ᱱᱟᱯᱟᱭ ᱡᱟᱹᱯᱤᱫ ᱟᱨ ᱡᱤᱨᱟᱹᱣ ᱫᱚᱦᱚᱭ ᱢᱮ᱾"
        },
        {
          "label": "ᱦᱟᱞᱠᱟ ᱪᱤᱱᱛᱟᱹ (5–9)",
          "advice": "ᱦᱟᱞᱠᱟ ᱪᱤᱱᱛᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱜᱟᱹᱦᱤᱨ ᱥᱟᱦᱮᱫ ᱟᱵᱷᱭᱟᱥ ᱢᱮ᱾"
        },
        {
          "label": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱪᱤᱱᱛᱟᱹ (10–14)",
          "advice": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱪᱤᱱᱛᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS (14416) ᱥᱟᱶ ᱨᱚᱲ ᱢᱮ᱾"
        },
        {
          "label": "ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱪᱤᱱᱛᱟᱹ (15–21)",
          "advice": "ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱪᱤᱱᱛᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱞᱚᱜᱚᱱ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS 14416 ᱜᱚᱲᱚ ᱦᱟᱛᱟᱣ ᱢᱮ᱾"
        }
      ]
    },
    "phq9": {
      "name": "ᱩᱫᱟᱥ ᱵᱤᱰᱟᱹᱣ (PHQ-9)",
      "shortName": "PHQ-9 ᱩᱫᱟᱥ",
      "badge": "9 ᱠᱩᱠᱞᱤ • ᱯᱟᱨᱚᱢ 2 ᱦᱟᱯᱛᱟ",
      "desc": "ᱢᱚᱱᱮ ᱫᱩᱠ, ᱨᱟᱹᱥᱠᱟᱹ ᱠᱚᱢ, ᱛᱷᱟᱠᱟᱣ ᱟᱨ ᱡᱟᱹᱯᱤᱫ/ᱨᱮᱸᱜᱮᱡ ᱵᱚᱫᱚᱞ ᱵᱤᱰᱟᱹᱣ ᱮᱫᱟᱭ᱾",
      "timeframe": "ᱯᱟᱨᱚᱢ 2 ᱦᱟᱯᱛᱟ ᱨᱮ ᱞᱟᱛᱟᱨ ᱨᱮᱱᱟᱜ ᱮᱴᱠᱮᱴᱚᱬᱮ ᱛᱮ ᱟᱢ ᱛᱤᱱᱟᱹᱜ ᱫᱷᱟᱣ ᱮᱢ ᱦᱟᱨᱠᱮᱛ ᱟᱠᱟᱱᱟ?",
      "options": [
        "ᱛᱤᱥ ᱦᱚᱸ ᱵᱟᱝ (0)",
        "ᱛᱤᱱᱟᱹᱜ ᱜᱟᱱ ᱢᱟᱦᱟᱸ (1)",
        "ᱟᱫᱷᱟ ᱠᱷᱚᱱ ᱵᱟᱹᱲᱛᱤ ᱢᱟᱦᱟᱸ (2)",
        "ᱥᱟᱱᱟᱢ ᱫᱤᱱ ᱞᱮᱠᱟ (3)"
      ],
      "questions": [
        "ᱠᱟᱹᱢᱤ ᱨᱮ ᱠᱚᱢ ᱢᱚᱱᱮ ᱥᱮ ᱨᱟᱹᱥᱠᱟᱹ",
        "ᱩᱫᱟᱥ, ᱱᱤᱨᱟᱥ ᱥᱮ ᱟᱥᱟ ᱵᱟᱹᱱᱩᱜ ᱵᱩᱡᱷᱟᱹᱣ",
        "ᱡᱟᱹᱯᱤᱫ ᱵᱟᱝ ᱦᱤᱡᱩᱜ ᱥᱮ ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱡᱟᱹᱯᱤᱫ",
        "ᱛᱷᱟᱠᱟᱣ ᱥᱮ ᱫᱟᱲᱮ ᱠᱚᱢ ᱵᱩᱡᱷᱟᱹᱣ",
        "ᱨᱮᱸᱜᱮᱡ ᱠᱚᱢ ᱥᱮ ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱡᱚᱢ",
        "ᱱᱤᱡᱮ ᱵᱟᱵᱚᱛ ᱵᱟᱹᱲᱤᱡ ᱩᱭᱦᱟᱹᱨ ᱥᱮ ᱟᱥᱚᱯᱷᱚᱞ ᱵᱩᱡᱷᱟᱹᱣ",
        "ᱠᱷᱚᱵᱚᱨ ᱠᱟᱜᱚᱡᱽ ᱯᱟᱲᱦᱟᱣ ᱥᱮ ᱴᱤᱵᱷᱤ ᱧᱮᱞ ᱨᱮ ᱢᱚᱱᱮ ᱵᱟᱝ ᱞᱟᱜᱟᱣ",
        "ᱮᱴᱟᱜ ᱦᱚᱲ ᱠᱚ ᱧᱮᱞ ᱞᱮᱠᱟ ᱵᱟᱹᱭ ᱛᱮ ᱛᱟᱲᱟᱢ/ᱨᱚᱲ ᱥᱮ ᱟᱹᱰᱤ ᱟᱠᱩᱞ ᱛᱮ ᱟᱹᱪᱩᱨᱚᱜ",
        "ᱜᱚᱡᱚᱜ ᱱᱟᱯᱟᱭᱟ ᱥᱮ ᱱᱤᱡᱮ ᱜᱷᱟᱹᱞᱚᱜ ᱨᱮᱱᱟᱜ ᱩᱭᱦᱟᱹᱨ"
      ],
      "bands": [
        {
          "label": "ᱠᱚᱢ ᱥᱮ ᱵᱟᱹᱱᱩᱜ (0–4)",
          "advice": "ᱪᱤᱱᱦᱟᱹ ᱠᱚᱢ ᱜᱮᱭᱟ᱾ ᱱᱟᱯᱟᱭ ᱡᱚᱢ ᱟᱨ ᱡᱤᱨᱟᱹᱣ ᱫᱚᱦᱚᱭ ᱢᱮ᱾"
        },
        {
          "label": "ᱦᱟᱞᱠᱟ ᱩᱫᱟᱥ (5–9)",
          "advice": "ᱦᱟᱞᱠᱟ ᱪᱤᱱᱦᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱛᱟᱲᱟᱢ ᱟᱨ ᱜᱷᱟᱨᱚᱸᱡᱽ ᱥᱟᱶ ᱨᱚᱲ ᱜᱚᱲᱚ ᱮᱢᱟ᱾"
        },
        {
          "label": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱩᱫᱟᱥ (10–14)",
          "advice": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱪᱤᱱᱦᱟᱹ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS (14416) ᱥᱟᱶ ᱨᱚᱲ ᱢᱮ᱾"
        },
        {
          "label": "ᱛᱟᱞᱟᱢᱟᱞᱟ-ᱟᱹᱰᱤ ᱩᱫᱟᱥ (15–19)",
          "advice": "ᱞᱚᱜᱚᱱ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS 14416 ᱥᱟᱶ ᱥᱟᱹᱜᱟᱹᱭ ᱡᱚᱲᱟᱣ ᱢᱮ᱾"
        },
        {
          "label": "ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱩᱫᱟᱥ (20–27)",
          "advice": "ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱞᱚᱜᱚᱱ ᱨᱟᱱ ᱜᱚᱲᱚ ᱦᱟᱛᱟᱣ ᱢᱮ ᱟᱨ Tele-MANAS 14416 ᱨᱮ ᱠᱚᱞ ᱢᱮ᱾"
        }
      ]
    },
    "who5": {
      "name": "ᱵᱷᱟᱹᱞᱟᱹᱭ ᱤᱱᱰᱮᱠᱥ (WHO-5)",
      "shortName": "WHO-5 ᱵᱷᱟᱹᱞᱟᱹᱭ",
      "badge": "5 ᱠᱩᱠᱞᱤ • ᱯᱟᱨᱚᱢ 2 ᱦᱟᱯᱛᱟ",
      "desc": "ᱥᱟᱠᱟᱨᱟᱛᱢᱚᱠ ᱫᱟᱲᱮ, ᱥᱟᱱᱛᱤ ᱟᱨ ᱫᱤᱱᱟᱹᱢ ᱨᱟᱹᱥᱠᱟᱹ ᱥᱚᱝ ᱮᱫᱟᱭ᱾",
      "timeframe": "ᱯᱟᱨᱚᱢ ᱵᱟᱨ ᱦᱟᱯᱛᱟ ᱨᱮ ᱞᱟᱛᱟᱨ ᱨᱮᱱᱟᱜ ᱠᱟᱛᱷᱟ ᱞᱮᱠᱟᱛᱮ ᱪᱮᱫ ᱞᱮᱠᱟᱢ ᱵᱩᱡᱷᱟᱹᱣ ᱠᱮᱫᱟ ᱵᱟᱪᱷᱟᱣ ᱢᱮ᱾",
      "options": [
        "ᱡᱚᱛᱚ ᱚᱠᱛᱚ (5)",
        "ᱵᱟᱹᱲᱛᱤ ᱚᱠᱛᱚ (4)",
        "ᱟᱫᱷᱟ ᱠᱷᱚᱱ ᱵᱟᱹᱲᱛᱤ (3)",
        "ᱟᱫᱷᱟ ᱠᱷᱚᱱ ᱠᱚᱢ (2)",
        "ᱛᱤᱱᱟᱹᱜ ᱚᱠᱛᱚ (1)",
        "ᱛᱤᱥ ᱦᱚᱸ ᱵᱟᱝ (0)"
      ],
      "questions": [
        "ᱤᱧ ᱨᱟᱹᱥᱠᱟᱹ ᱟᱨ ᱱᱟᱯᱟᱭ ᱢᱚᱱᱮ ᱛᱮᱧ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ",
        "ᱤᱧ ᱥᱟᱱᱛᱤ ᱟᱨ ᱛᱟᱱᱟᱣ ᱵᱟᱹᱱᱩᱜ ᱛᱮᱧ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ",
        "ᱤᱧ ᱪᱩᱥᱛ ᱟᱨ ᱫᱟᱲᱮ ᱥᱟᱶᱛᱮᱧ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ",
        "ᱥᱮᱛᱟᱜ ᱨᱮ ᱱᱟᱣᱟ ᱟᱨ ᱡᱤᱨᱟᱹᱣ ᱵᱩᱡᱷᱟᱹᱣ ᱠᱟᱛᱮᱧ ᱵᱮᱨᱮᱫ ᱮᱱᱟ",
        "ᱤᱧᱟᱜ ᱫᱤᱱᱟᱹᱢ ᱡᱤᱭᱚᱱ ᱤᱧ ᱠᱩᱥᱤᱭᱟᱜ ᱠᱟᱛᱷᱟ ᱛᱮ ᱯᱮᱨᱮᱡ ᱟᱠᱟᱱᱟ"
      ],
      "bands": [
        {
          "label": "ᱩᱥᱩᱞ ᱵᱷᱟᱹᱞᱟᱹᱭ (70–100%)",
          "advice": "ᱟᱢᱟᱜ ᱢᱚᱱᱮ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱱᱟᱯᱟᱭ ᱜᱮᱭᱟ᱾ ᱱᱚᱣᱟ ᱟᱵᱷᱭᱟᱥ ᱫᱚᱦᱚᱭ ᱢᱮ᱾"
        },
        {
          "label": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱵᱷᱟᱹᱞᱟᱹᱭ (51–69%)",
          "advice": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱵᱷᱟᱹᱞᱟᱹᱭ᱾ ᱡᱤᱨᱟᱹᱣ ᱟᱨ ᱜᱟᱯᱟᱞᱢᱟᱨᱟᱣ ᱞᱟᱹᱜᱤᱫ ᱚᱠᱛᱚ ᱚᱰᱚᱠ ᱢᱮ᱾"
        },
        {
          "label": "ᱠᱚᱢ ᱟᱠᱟᱱ ᱵᱷᱟᱹᱞᱟᱹᱭ (29–50%)",
          "advice": "50% ᱥᱮ ᱠᱚᱢ ᱮᱞ ᱫᱚ ᱠᱚᱢ ᱵᱷᱟᱹᱞᱟᱹᱭ ᱩᱫᱩᱜᱟ᱾ PHQ-9 ᱵᱤᱰᱟᱹᱣ ᱢᱮ ᱟᱨ Tele-MANAS (14416) ᱨᱮ ᱨᱚᱲ ᱢᱮ᱾"
        },
        {
          "label": "ᱟᱹᱰᱤ ᱠᱚᱢ ᱵᱷᱟᱹᱞᱟᱹᱭ (0–28%)",
          "advice": "ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS 14416 (24×7) ᱨᱮ ᱥᱟᱹᱜᱟᱹᱭ ᱡᱚᱲᱟᱣ ᱢᱮ᱾"
        }
      ]
    },
    "k10": {
      "name": "ᱢᱚᱱᱮ ᱛᱟᱱᱟᱣ ᱥᱠᱮᱞ (K10)",
      "shortName": "K10 ᱛᱟᱱᱟᱣ",
      "badge": "10 ᱠᱩᱠᱞᱤ • ᱯᱟᱨᱚᱢ 30 ᱢᱟᱦᱟᱸ",
      "desc": "ᱯᱟᱨᱚᱢ ᱪᱟᱸᱫᱚ ᱨᱮᱱᱟᱜ ᱛᱷᱟᱠᱟᱣ, ᱵᱚᱛᱚᱨ ᱟᱨ ᱢᱚᱱᱮ ᱫᱟᱵᱟᱣ ᱵᱤᱰᱟᱹᱣ ᱮᱫᱟᱭ᱾",
      "timeframe": "ᱯᱟᱨᱚᱢ 30 ᱢᱟᱦᱟᱸ ᱨᱮ, ᱟᱢ ᱛᱤᱱᱟᱹᱜ ᱫᱷᱟᱣ ᱮᱢ ᱵᱩᱡᱷᱟᱹᱣ ᱠᱮᱫᱟ ᱡᱮ...",
      "options": [
        "ᱛᱤᱥ ᱦᱚᱸ ᱵᱟᱝ (1)",
        "ᱠᱟᱹᱡ ᱚᱠᱛᱚ (2)",
        "ᱛᱤᱱᱟᱹᱜ ᱚᱠᱛᱚ (3)",
        "ᱵᱟᱹᱲᱛᱤ ᱚᱠᱛᱚ (4)",
        "ᱡᱚᱛᱚ ᱚᱠᱛᱚ (5)"
      ],
      "questions": [
        "...ᱵᱤᱱᱟᱹ ᱠᱟᱨᱚᱱ ᱛᱷᱟᱠᱟᱣ ᱮᱢ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ?",
        "...ᱵᱚᱛᱚᱨ ᱥᱮ ᱟᱠᱩᱞ ᱮᱢ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ?",
        "...ᱱᱩᱱᱟᱹᱜ ᱟᱠᱩᱞ ᱡᱮ ᱪᱮᱫ ᱦᱚᱸ ᱛᱷᱤᱨ ᱵᱟᱝ ᱫᱟᱲᱮᱭᱟᱫᱟ?",
        "...ᱟᱥᱟ ᱵᱟᱹᱱᱩᱜ ᱮᱢ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ?",
        "...ᱟᱠᱩᱞ ᱥᱮ ᱪᱚᱸᱪᱚᱞ ᱮᱢ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ?",
        "...ᱱᱩᱱᱟᱹᱜ ᱟᱠᱩᱞ ᱡᱮ ᱛᱷᱤᱨ ᱵᱟᱢ ᱫᱩᱲᱩᱵ ᱫᱟᱲᱮᱭᱟᱫᱟ?",
        "...ᱩᱫᱟᱥ ᱮᱢ ᱛᱟᱦᱮᱸ ᱠᱟᱱᱟ?",
        "...ᱡᱚᱛᱚ ᱠᱟᱹᱢᱤ ᱟᱹᱰᱤ ᱠᱚᱥᱴᱚ ᱵᱩᱡᱷᱟᱹᱣᱜ ᱠᱟᱱ ᱛᱟᱦᱮᱸᱱᱟ?",
        "...ᱱᱩᱱᱟᱹᱜ ᱫᱩᱠ ᱡᱮ ᱪᱮᱫ ᱦᱚᱸ ᱨᱟᱹᱥᱠᱟᱹ ᱵᱟᱝ ᱮᱢ ᱫᱟᱲᱮᱭᱟᱫᱟ?",
        "...ᱱᱤᱡᱮ ᱵᱮᱠᱟᱨ ᱮᱢ ᱢᱚᱱᱮᱭᱮᱫ ᱛᱟᱦᱮᱸᱱᱟ?"
      ],
      "bands": [
        {
          "label": "ᱠᱚᱢ ᱛᱟᱱᱟᱣ — ᱱᱟᱯᱟᱭ (10–19)",
          "advice": "ᱢᱚᱱᱮ ᱛᱟᱱᱟᱣ ᱠᱚᱢ ᱜᱮᱭᱟ᱾ ᱠᱟᱹᱢᱤ ᱟᱨ ᱡᱤᱭᱚᱱ ᱥᱟᱢᱟᱱ ᱫᱚᱦᱚᱭ ᱢᱮ᱾"
        },
        {
          "label": "ᱦᱟᱞᱠᱟ ᱛᱟᱱᱟᱣ (20–24)",
          "advice": "ᱦᱟᱞᱠᱟ ᱛᱟᱱᱟᱣ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱡᱟᱹᱯᱤᱫ ᱟᱨ ᱡᱤᱨᱟᱹᱣ ᱨᱮ ᱢᱚᱱᱮ ᱮᱢᱚᱜ ᱢᱮ᱾"
        },
        {
          "label": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱛᱟᱱᱟᱣ (25–29)",
          "advice": "ᱛᱟᱞᱟᱢᱟᱞᱟ ᱛᱟᱱᱟᱣ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱰᱟᱠᱛᱚᱨ ᱥᱮ Tele-MANAS (14416) ᱥᱟᱶ ᱨᱚᱲ ᱢᱮ᱾"
        },
        {
          "label": "ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱛᱟᱱᱟᱣ (30–50)",
          "advice": "ᱟᱹᱰᱤ ᱵᱟᱹᱲᱛᱤ ᱛᱟᱱᱟᱣ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱞᱚᱜᱚᱱ ᱜᱚᱲᱚ ᱦᱟᱛᱟᱣ ᱢᱮ ᱥᱮ Tele-MANAS 14416 ᱨᱮ ᱠᱚᱞ ᱢᱮ᱾"
        }
      ]
    }
  },
  "ur": {
    "ui": {
      "govTop": "حکومتِ ہند • وزارتِ صحت و خاندانی بہبود",
      "langLabel": "زبان",
      "dayLabel": "دن",
      "nightLabel": "رات",
      "headerTitle": "شعبہ پیشہ ورانہ صحت",
      "headerSub": "AIIHPH، کولکتہ • وزارتِ صحت و خاندانی بہبود، حکومتِ ہند",
      "backPortal": "لیب پورٹل",
      "backBanner": "ڈسپلے بینر",
      "footerText": "<strong>AI OHS انوویشن لیب</strong> — کارکنان کی ذہنی صحت کی خود جانچ • AIIH&amp;PH کولکتہ (MoHFW) اور RLI کولکتہ (DGOSH, MoLE)، حکومتِ ہند",
      "crisisTitle": "کیا آپ بحران میں ہیں یا خود کو نقصان پہنچانے کا سوچ رہے ہیں؟",
      "crisisDesc": "وزارتِ صحت و خاندانی بہبود کی جانب سے پورے بھارت میں مفت، خفیہ، 24×7 ذہنی صحت کی مدد۔",
      "crisisCallBtn": "ابھی مدد حاصل کریں — Tele-MANAS 14416 پر کال کریں (مفت، 24×7)",
      "crisisWebBtn": "Tele-MANAS پورٹل دیکھیں",
      "heroKicker": "کارکنان کی ذہنی صحت و بہبود • خفیہ خود جانچ",
      "heroTitle": "کارکنان کی ذہنی صحت کی خود جانچ",
      "heroSubtitle": "چار بین الاقوامی مستند اسکریننگ ٹولز کے ذریعے اپنی بے چینی، مزاج، روزمرہ صحت اور ذہنی دباؤ کی خفیہ جانچ کریں۔",
      "privacyBadge": "100% نجی — آپ کے جوابات صرف آپ کے آلے پر محفوظ رہتے ہیں",
      "snapshotTitle": "آپ کی ذہنی صحت کی جانچ کا خلاصہ",
      "completedLabel": "مکمل",
      "notStartedLabel": "شروع کرنے کے لیے تیار",
      "takeCheckBtn": "خود جانچ شروع کریں",
      "retakeBtn": "دوبارہ جانچ کریں",
      "submitBtn": "میرا نتیجہ دکھائیں",
      "resetBtn": "جوابات صاف کریں",
      "printBtn": "پرنٹ / خلاصہ محفوظ کریں",
      "answeredOf": "جواب دیے گئے",
      "unansweredAlert": "نتیجہ دیکھنے سے پہلے براہِ کرم تمام سوالات کے جوابات دیں۔",
      "resultTitle": "آپ کی خود جانچ کا خلاصہ",
      "scoreLabel": "کل اسکور",
      "severityLabel": "اسکریننگ اشارہ",
      "guidanceLabel": "مددگار اگلے اقدامات",
      "disclaimerTitle": "اہم اطلاع",
      "disclaimerText": "یہ خود جانچ صرف آگاہی اور ابتدائی اسکریننگ کے لیے ہے، طبی تشخیص نہیں۔ براہِ کرم مستند ڈاکٹر یا مشیر سے رجوع کریں۔",
      "item9AlertTitle": "آپ تنہا نہیں ہیں — فوری مدد دستیاب ہے",
      "item9AlertDesc": "آپ نے خود کو نقصان پہنچانے کے خیالات ظاہر کیے ہیں۔ براہِ کرم فوراً Tele-MANAS 14416 (مفت، 24×7) پر کال کریں یا ڈاکٹر سے بات کریں۔"
    },
    "gad7": {
      "name": "بے چینی کی جانچ (GAD-7)",
      "shortName": "GAD-7 بے چینی",
      "badge": "7 سوالات • گزشتہ 2 ہفتے",
      "desc": "عمومی بے چینی، گھبراہٹ، حد سے زیادہ فکر اور کام کے دباؤ کی جانچ کرتا ہے۔",
      "timeframe": "گزشتہ 2 ہفتوں میں، آپ درج ذیل مسائل سے کتنی بار پریشان ہوئے؟",
      "options": [
        "بالکل نہیں (0)",
        "کئی دن (1)",
        "نصف سے زیادہ دن (2)",
        "تقریباً ہر روز (3)"
      ],
      "questions": [
        "گھبراہٹ، بے چینی یا تناؤ محسوس کرنا",
        "فکر کو روک یا قابو نہ کر پانا",
        "مختلف باتوں کے بارے میں بہت زیادہ فکر کرنا",
        "آرام کرنے میں دشواری محسوس کرنا",
        "اتنا بے چین رہنا کہ سکون سے بیٹھنا مشکل ہو",
        "آسانی سے چڑچڑا یا غصہ ہو جانا",
        "خوف محسوس کرنا جیسے کوئی برا واقعہ ہونے والا ہو"
      ],
      "bands": [
        {
          "label": "کم سے کم بے چینی (0–4)",
          "advice": "علامات بہت کم ہیں۔ اچھی نیند اور کام کے دوران مختصر وقفے جاری رکھیں۔"
        },
        {
          "label": "ہلکی بے چینی (5–9)",
          "advice": "ہلکی بے چینی ہے۔ گہرے سانس لینے کی مشق کریں اور پریشانیاں بانٹیں۔"
        },
        {
          "label": "درمیانی بے چینی (10–14)",
          "advice": "درمیانی بے چینی ہے۔ ڈاکٹر سے ملیں یا Tele-MANAS (14416) پر کال کریں۔"
        },
        {
          "label": "شدید بے چینی (15–21)",
          "advice": "شدید بے چینی ہے۔ براہِ کرم فوری طبی مدد یا Tele-MANAS 14416 سے رابطہ کریں۔"
        }
      ]
    },
    "phq9": {
      "name": "ڈپریشن کی جانچ (PHQ-9)",
      "shortName": "PHQ-9 ڈپریشن",
      "badge": "9 سوالات • گزشتہ 2 ہفتے",
      "desc": "اداسی، دلچسپی کی کمی، تھکان اور نیند/بھوک کی تبدیلیوں کی جانچ کرتا ہے۔",
      "timeframe": "گزشتہ 2 ہفتوں میں، آپ درج ذیل مسائل سے کتنی بار پریشان ہوئے؟",
      "options": [
        "بالکل نہیں (0)",
        "کئی دن (1)",
        "نصف سے زیادہ دن (2)",
        "تقریباً ہر روز (3)"
      ],
      "questions": [
        "کاموں میں کم دلچسپی یا خوشی محسوس کرنا",
        "اداس، افسردہ یا ناامید محسوس کرنا",
        "نیند آنے میں دشواری یا بہت زیادہ سونا",
        "تھکان یا کم توانائی محسوس کرنا",
        "بھوک کم لگنا یا بہت زیادہ کھانا",
        "اپنے بارے میں برا محسوس کرنا — یا خود کو ناکام سمجھنا",
        "اخبار پڑھنے یا ٹی وی دیکھنے میں توجہ مرکوز کرنے میں دشواری",
        "اتنا آہستہ چلنا/بولنا کہ لوگ محسوس کریں یا بہت بے چینی سے گھومنا",
        "مر جانے یا خود کو نقصان پہنچانے کے خیالات آنا"
      ],
      "bands": [
        {
          "label": "کم سے کم یا نہیں (0–4)",
          "advice": "علامات بہت کم ہیں۔ متوازن غذا اور باقاعدہ آرام جاری رکھیں۔"
        },
        {
          "label": "ہلکا ڈپریشن (5–9)",
          "advice": "ہلکی علامات ہیں۔ چہل قدمی اور خاندان سے گفتگو مددگار ہوگی۔"
        },
        {
          "label": "درمیانہ ڈپریشن (10–14)",
          "advice": "درمیانی علامات ہیں۔ ڈاکٹر یا Tele-MANAS (14416) سے مشورہ کریں۔"
        },
        {
          "label": "درمیانہ-شدید ڈپریشن (15–19)",
          "advice": "جلد از جلد ماہر ذہنی صحت یا Tele-MANAS 14416 سے رابطہ کریں۔"
        },
        {
          "label": "شدید ڈپریشن (20–27)",
          "advice": "براہِ کرم فوری طبی مدد لیں اور Tele-MANAS 14416 پر کال کریں۔"
        }
      ]
    },
    "who5": {
      "name": "بہبود کا اشاریہ (WHO-5)",
      "shortName": "WHO-5 بہبود",
      "badge": "5 سوالات • گزشتہ 2 ہفتے",
      "desc": "مثبت ذہنی توانائی، سکون اور روزمرہ دلچسپی کی پیمائش کرتا ہے۔",
      "timeframe": "گزشتہ دو ہفتوں میں آپ نے ہر بیان کے مطابق کیسا محسوس کیا منتخب کریں۔",
      "options": [
        "ہر وقت (5)",
        "زیادہ تر وقت (4)",
        "نصف سے زیادہ وقت (3)",
        "نصف سے کم وقت (2)",
        "کچھ وقت (1)",
        "کبھی نہیں (0)"
      ],
      "questions": [
        "میں نے خوش اور اچھے مزاج میں محسوس کیا ہے",
        "میں نے پرسکون اور تناؤ سے آزاد محسوس کیا ہے",
        "میں نے چست اور توانا محسوس کیا ہے",
        "میں صبح تروتازہ اور آرام دہ محسوس کر کے جاگا ہوں",
        "میری روزمرہ زندگی میری دلچسپی کی چیزوں سے بھری رہی ہے"
      ],
      "bands": [
        {
          "label": "اعلیٰ بہبود (70–100%)",
          "advice": "آپ کی ذہنی بہبود مضبوط ہے۔ ان اچھی عادات کو برقرار رکھیں۔"
        },
        {
          "label": "درمیانی بہبود (51–69%)",
          "advice": "درمیانی بہبود۔ آرام اور بات چیت کے لیے وقت نکالیں۔"
        },
        {
          "label": "کم ہوئی بہبود (29–50%)",
          "advice": "50% یا کم اسکور کم بہبود کی نشاندہی کرتا ہے۔ PHQ-9 جانچ کریں اور Tele-MANAS (14416) پر بات کریں۔"
        },
        {
          "label": "کم بہبود (0–28%)",
          "advice": "براہِ کرم ڈاکٹر یا Tele-MANAS 14416 (مفت، 24×7) سے رابطہ کریں۔"
        }
      ]
    },
    "k10": {
      "name": "نفسیاتی دباؤ اسکیل (K10)",
      "shortName": "K10 دباؤ",
      "badge": "10 سوالات • گزشتہ 30 دن",
      "desc": "گزشتہ مہینے کی تھکان، گھبراہٹ اور ذہنی دباؤ کا اندازہ لگاتا ہے۔",
      "timeframe": "گزشتہ 30 دنوں میں، آپ نے کتنی بار محسوس کیا کہ آپ...",
      "options": [
        "کبھی نہیں (1)",
        "تھوڑا وقت (2)",
        "کچھ وقت (3)",
        "زیادہ تر وقت (4)",
        "ہر وقت (5)"
      ],
      "questions": [
        "...بغیر کسی وجہ کے تھکے ہوئے تھے؟",
        "...گھبرائے ہوئے تھے؟",
        "...اتنے گھبرائے ہوئے کہ کوئی چیز پرسکون نہ کر سکی؟",
        "...ناامید تھے؟",
        "...بے چین یا بے قرار تھے؟",
        "...اتنے بے چین کہ سکون سے بیٹھ نہ سکے؟",
        "...اداس تھے؟",
        "...ہر کام بہت محنت طلب محسوس ہوتا تھا؟",
        "...اتنے غمگین کہ کوئی چیز خوش نہ کر سکی؟",
        "...خود کو بیکار محسوس کر رہے تھے؟"
      ],
      "bands": [
        {
          "label": "کم دباؤ — صحت مند (10–19)",
          "advice": "ذہنی دباؤ کم ہے۔ کام اور زندگی کا توازن برقرار رکھیں۔"
        },
        {
          "label": "ہلکا نفسیاتی دباؤ (20–24)",
          "advice": "ہلکا دباؤ ہے۔ نیند اور آرام کو ترجیح دیں۔"
        },
        {
          "label": "درمیانہ نفسیاتی دباؤ (25–29)",
          "advice": "درمیانہ دباؤ ہے۔ ڈاکٹر یا Tele-MANAS (14416) سے مشورہ کریں۔"
        },
        {
          "label": "شدید نفسیاتی دباؤ (30–50)",
          "advice": "شدید دباؤ ہے۔ براہِ کرم فوری مدد حاصل کریں یا Tele-MANAS 14416 پر کال کریں۔"
        }
      ]
    }
  },
  "ks": {
    "ui": {
      "govTop": "حکومتِ ہند • وزارتِ صحت و خاندانی بہبود",
      "langLabel": "زبان",
      "dayLabel": "دۄہ",
      "nightLabel": "راتھ",
      "headerTitle": "شعبہ پیشہ ورانہ صحت",
      "headerSub": "AIIHPH، کولکتہ • وزارتِ صحت و خاندانی بہبود، حکومتِ ہند",
      "backPortal": "لیب پورٹل",
      "backBanner": "ڈسپلے بینر",
      "footerText": "<strong>AI OHS انوویشن لیب</strong> — کٲم کرن والین ہنٛز ذہنی صحت جانٛچ • AIIH&amp;PH کولکتہ (MoHFW) تہٕ RLI کولکتہ (DGOSH, MoLE)، حکومتِ ہند",
      "crisisTitle": "کیٛاہ تُہؠ بحرانس منٛز چھیو یا پننہِ پانَس نۄقصان واتناونُک سوچان چھیو؟",
      "crisisDesc": "وزارتِ صحت و خاندانی بہبود طرفہٕ پورٕ ہندوستانَس منٛز مفت، خفیہ، 24×7 ذہنی صحت مدد۔",
      "crisisCallBtn": "وۄنؠ مدد رٹِو — Tele-MANAS 14416 پیٹھ کال کٔرِو (مفت، 24×7)",
      "crisisWebBtn": "Tele-MANAS پورٹل وُچھِو",
      "heroKicker": "کٲم کرن والین ہنٛز ذہنی صحت تہٕ بہبود • خفیہ خود جانٛچ",
      "heroTitle": "کٲم کرن والین ہنٛز ذہنی صحت جانٛچ",
      "heroSubtitle": "ژۄرَن تسلیم شدٕ پیمانَن ذٔریعہٕ پنٕنؠ فکر، مزاج، روزمرہ صحت تہٕ دباوُک خفیہ جایزٕ رٹِو۔",
      "privacyBadge": "100% ذٲتی — تُہنٛدؠ جواب چھیہ صرف تُہنٛدِس ڈیوایِسَس پیٹھ روزان",
      "snapshotTitle": "تُہنٛز ذہنی صحت جانٛچ حالت",
      "completedLabel": "مکمل",
      "notStartedLabel": "شروع کرنہٕ خٲطرٕ تیار",
      "takeCheckBtn": "جانٛچ شروع کٔرِو",
      "retakeBtn": "دوبارٕ جانٛچ کٔرِو",
      "submitBtn": "میون نتیجہ وُچھِو",
      "resetBtn": "جواب صاف کٔرِو",
      "printBtn": "پرنٹ / خلاصہ محفوظ کٔرِو",
      "answeredOf": "جواب دِتؠ",
      "unansweredAlert": "نتیجہ وُچھنہٕ برٛونٛہہ مہربٲنی کٔرِتھ سٲرؠ سۄالن ہنٛدؠ جواب دِیِو۔",
      "resultTitle": "تُہنٛز جانٛچُک خلاصہ",
      "scoreLabel": "کل سکور",
      "severityLabel": "جانٛچ اشارٕ",
      "guidanceLabel": "مددگار برٛونٛہہ قدم",
      "disclaimerTitle": "اہم اطلاع",
      "disclaimerText": "یہِ جانٛچ چھیہ صرف بنیٲدی آگاہی خٲطرٕ، طبی تشخیص نہٕ۔ مہربٲنی کٔرِتھ ڈاکٹرَس سۭتؠ صلاح کٔرِو۔",
      "item9AlertTitle": "تُہؠ کُنہِ زَنہٕ چھیو نہٕ — فوری مدد چھیہ دستیاب",
      "item9AlertDesc": "تُہؠ چھُ پننہِ پانَس نۄقصان واتناونُک خیال ظٲہر کوٚرمُت۔ مہربٲنی کٔرِتھ فوراً Tele-MANAS 14416 (مفت، 24×7) پیٹھ کال کٔرِو یا ڈاکٹرَس سۭتؠ کتھ کٔرِو۔"
    },
    "gad7": {
      "name": "فکر تہٕ بے چینی جانٛچ (GAD-7)",
      "shortName": "GAD-7 فکر",
      "badge": "7 سۄال • گزشتہ 2 ہفتہٕ",
      "desc": "عام بے چینی، فکر تہٕ کٲم ہنٛدِ دباوُک جایزٕ رٹان۔",
      "timeframe": "گزشتہ 2 ہفتن منٛز، بۄنہٕ دِتؠ مَسلَن سۭتؠ کٔتِس وۄقَس پریشان گٔیِو؟",
      "options": [
        "بلکل نہٕ (0)",
        "کینٛہہ دۄہ (1)",
        "نصفہٕ کھۄتہٕ زیٛادٕ دۄہ (2)",
        "تقریباً ہر دۄہ (3)"
      ],
      "questions": [
        "گھبراہٹ، فکر یا تناو محسوس کرُن",
        "فکر بند کرنس یا قابو تھونس منٛز ناکٲمی",
        "مختلف چیزَن متعلق واریاہ فکر کرُن",
        "آرام کرنس منٛز دشواری",
        "تیوٗت بے چین روزُن زِ آرام سۭتؠ بِہُن مشکل گژھہِ",
        "آسٲنی سۭتؠ ناراض یا چِڑچِڑا گژھُن",
        "خوف محسوس کرُن زِ کینٛہہ برُہ گژھہِ"
      ],
      "bands": [
        {
          "label": "کم فکر (0–4)",
          "advice": "فکر چھیہ واریاہ کم۔ اصل نینٛدر تہٕ کٲم منٛز آرام برقرار تھٲوِو۔"
        },
        {
          "label": "ہلکی فکر (5–9)",
          "advice": "ہلکی فکر چھیہ۔ سرُتھ شانس نِیِو تہٕ کتھ بانٹِو۔"
        },
        {
          "label": "درمیٲنی فکر (10–14)",
          "advice": "درمیٲنی فکر چھیہ۔ ڈاکٹر یا Tele-MANAS (14416) سۭتؠ رابطہٕ کٔرِو۔"
        },
        {
          "label": "شدید فکر (15–21)",
          "advice": "شدید فکر چھیہ۔ مہربٲنی کٔرِتھ فوراً طبی مدد یا Tele-MANAS 14416 رٹِو۔"
        }
      ]
    },
    "phq9": {
      "name": "اداسی جانٛچ (PHQ-9)",
      "shortName": "PHQ-9 اداسی",
      "badge": "9 سۄال • گزشتہ 2 ہفتہٕ",
      "desc": "اداسی، دلچسپی کم گژھُن، تھکن تہٕ نینٛدر/بۄچھہِ ہنٛز تبدیلی جانٛچان۔",
      "timeframe": "گزشتہ 2 ہفتن منٛز، بۄنہٕ دِتؠ مَسلَن سۭتؠ کٔتِس وۄقَس پریشان گٔیِو؟",
      "options": [
        "بلکل نہٕ (0)",
        "کینٛہہ دۄہ (1)",
        "نصفہٕ کھۄتہٕ زیٛادٕ دۄہ (2)",
        "تقریباً ہر دۄہ (3)"
      ],
      "questions": [
        "کٲمن منٛز کم دلچسپی یا خوشی محسوس کرُن",
        "اداس، مایوس یا ناامید محسوس کرُن",
        "نینٛدر یِنس منٛز مشکل یا واریاہ شونٛگُن",
        "تھکن یا کم طاقت محسوس کرُن",
        "بۄچھہِ کم لگن یا واریاہ کھین",
        "پننہِ پانَس متعلق برُہ محسوس کرُن",
        "اخبار پرنس یا ٹی وی وُچھنس منٛز توجہ نہٕ روزُن",
        "واریاہ لۄت پکُن/وَنُن یا واریاہ بے چین گٔژھِتھ پھرُن",
        "مرُن بہتر یا پننہِ پانَس نۄقصان واتناونُک خیال"
      ],
      "bands": [
        {
          "label": "کم یا نہٕ (0–4)",
          "advice": "علامات کم چھیہ۔ متوازن کھین تہٕ آرام جاری تھٲوِو۔"
        },
        {
          "label": "ہلکی اداسی (5–9)",
          "advice": "ہلکی علامات چھیہ۔ پکُن تہٕ گَرَس سۭتؠ کتھ کرُن مدد کرِ۔"
        },
        {
          "label": "درمیٲنی اداسی (10–14)",
          "advice": "درمیٲنی علامات چھیہ۔ ڈاکٹر یا Tele-MANAS (14416) سۭتؠ مشورٕ کٔرِو۔"
        },
        {
          "label": "درمیٲنی-شدید اداسی (15–19)",
          "advice": "جلد از جلد ڈاکٹر یا Tele-MANAS 14416 سۭتؠ رابطہٕ کٔرِو۔"
        },
        {
          "label": "شدید اداسی (20–27)",
          "advice": "مہربٲنی کٔرِتھ فوراً طبی مدد رٹِو تہٕ Tele-MANAS 14416 پیٹھ کال کٔرِو۔"
        }
      ]
    },
    "who5": {
      "name": "بہبود اشاریہ (WHO-5)",
      "shortName": "WHO-5 بہبود",
      "badge": "5 سۄال • گزشتہ 2 ہفتہٕ",
      "desc": "مثبت طاقت، سکون تہٕ روزمرہ خوشی ناپان۔",
      "timeframe": "گزشتہ دوین ہفتن منٛز تُہؠ ہر جُملَس مطابق کِتھ کٔنؠ محسوس کوٚر؟",
      "options": [
        "ہر وقت (5)",
        "زیٛادٕ تر وقت (4)",
        "نصفہٕ کھۄتہٕ زیٛادٕ (3)",
        "نصفہٕ کھۄتہٕ کم (2)",
        "کینٛہہ وقت (1)",
        "زانہہ نہٕ (0)"
      ],
      "questions": [
        "مہٕ چھیہ خوش تہٕ اصل مزاجس منٛز محسوس کوٚرمُت",
        "مہٕ چھیہ پرسکون تہٕ بے تناو محسوس کوٚرمُت",
        "مہٕ چھیہ چست تہٕ طاقتور محسوس کوٚرمُت",
        "صبحس منٛز تازٕ تہٕ آرام سۭتؠ وۄتھمُت",
        "میٲنؠ روزمرہ زندگی چھیہ دلچسپ چیزَن سۭتؠ بٔرِتھ"
      ],
      "bands": [
        {
          "label": "اعلیٰ بہبود (70–100%)",
          "advice": "تُہنٛز ذہنی بہبود چھیہ مضبوط۔ یہِ اصل عادت برقرار تھٲوِو۔"
        },
        {
          "label": "درمیٲنی بہبود (51–69%)",
          "advice": "درمیٲنی بہبود۔ آرام تہٕ کتھ باتہٕ خٲطرٕ وقت کٔڈِو۔"
        },
        {
          "label": "کم بہبود (29–50%)",
          "advice": "50% یا کم سکور کم بہبود ظٲہر کران۔ PHQ-9 جانٛچ کٔرِو تہٕ Tele-MANAS (14416) سۭتؠ کتھ کٔرِو۔"
        },
        {
          "label": "واریاہ کم بہبود (0–28%)",
          "advice": "مہربٲنی کٔرِتھ ڈاکٹر یا Tele-MANAS 14416 (مفت، 24×7) سۭتؠ رابطہٕ کٔرِو۔"
        }
      ]
    },
    "k10": {
      "name": "ذہنی دباو پیمانہٕ (K10)",
      "shortName": "K10 دباو",
      "badge": "10 سۄال • گزشتہ 30 دۄہ",
      "desc": "گزشتہ رؠتُک تھکن، گھبراہٹ تہٕ ذہنی دباو ناپان۔",
      "timeframe": "گزشتہ 30 دۄہن منٛز، تُہؠ کٔتِس وۄقَس محسوس کوٚر زِ تُہؠ...",
      "options": [
        "زانہہ نہٕ (1)",
        "تھوڑا وقت (2)",
        "کینٛہہ وقت (3)",
        "زیٛادٕ تر وقت (4)",
        "ہر وقت (5)"
      ],
      "questions": [
        "...بغیر کُنہِ وجہ تھکِتھ ٲسِو؟",
        "...گھبراہٹس منٛز ٲسِو؟",
        "...تیوٗت گھبراہٹ زِ کینٛہہ آرام دِتھ ہیوٚک نہٕ؟",
        "...ناامید ٲسِو؟",
        "...بے چین یا بے قرار ٲسِو؟",
        "...تیوٗت بے چین زِ آرام سۭتؠ بِہِتھ ہیٚکِو نہٕ؟",
        "...اداس ٲسِو؟",
        "...ہر کٲم واریاہ مشکل لگن وٲلؠ ٲس؟",
        "...تیوٗت غمگین زِ کینٛہہ خوش کٔرِتھ ہیوٚک نہٕ؟",
        "...پننہِ پانَس بیکار سمجان ٲسِو؟"
      ],
      "bands": [
        {
          "label": "کم دباو — ٹھیک (10–19)",
          "advice": "ذہنی دباو کم چھُ۔ کٲم تہٕ زندگی ہنٛد توازن تھٲوِو۔"
        },
        {
          "label": "ہلکو دباو (20–24)",
          "advice": "ہلکو دباو چھُ۔ نینٛدر تہٕ آرامَس ترجیح دِیِو۔"
        },
        {
          "label": "درمیٲنی دباو (25–29)",
          "advice": "درمیٲنی دباو چھُ۔ ڈاکٹر یا Tele-MANAS (14416) سۭتؠ کتھ کٔرِو۔"
        },
        {
          "label": "شدید دباو (30–50)",
          "advice": "شدید دباو چھُ۔ مہربٲنی کٔرِتھ فوراً مدد رٹِو یا Tele-MANAS 14416 پیٹھ کال کٔرِو۔"
        }
      ]
    }
  },
  "sd": {
    "ui": {
      "govTop": "حڪومتِ هند • صحت ۽ خانداني ڀلائي جي وزارت",
      "langLabel": "ٻولي",
      "dayLabel": "ڏينهن",
      "nightLabel": "رات",
      "headerTitle": "پيشه ورانه صحت کاتو",
      "headerSub": "AIIHPH، ڪولڪتا • صحت ۽ خانداني ڀلائي جي وزارت، حڪومتِ هند",
      "backPortal": "ليب پورٽل",
      "backBanner": "ڊسپلي بينر",
      "footerText": "<strong>AI OHS انوويشن ليب</strong> — مزدورن جي ذهني صحت جي خود جانچ • AIIH&amp;PH ڪولڪتا (MoHFW) ۽ RLI ڪولڪتا (DGOSH, MoLE)، حڪومتِ هند",
      "crisisTitle": "ڇا توهان بحران ۾ آهيو يا پنهنجو پاڻ کي نقصان پهچائڻ جو سوچي رهيا آهيو؟",
      "crisisDesc": "صحت ۽ خانداني ڀلائي جي وزارت پاران سڄي هندستان ۾ مفت، رازدارانه، 24×7 ذهني صحت جي مدد.",
      "crisisCallBtn": "هاڻي مدد وٺو — Tele-MANAS 14416 تي ڪال ڪريو (مفت، 24×7)",
      "crisisWebBtn": "Tele-MANAS پورٽل تي وڃو",
      "heroKicker": "مزدورن جي ذهني صحت ۽ ڀلائي • رازدارانه خود جانچ",
      "heroTitle": "مزدورن جي ذهني صحت جي خود جانچ",
      "heroSubtitle": "چار عالمي تسليم ٿيل اوزارن ذريعي پنهنجي ڳڻتي، مزاج، روزاني ڀلائي ۽ دٻاءُ جي رازدارانه جانچ ڪريو.",
      "privacyBadge": "100% ذاتي — توهان جا جواب صرف توهان جي ڊوائيس تي رهن ٿا",
      "snapshotTitle": "توهان جي ذهني صحت جي جانچ جي صورتحال",
      "completedLabel": "مڪمل",
      "notStartedLabel": "شروع ڪرڻ لاءِ تيار",
      "takeCheckBtn": "خود جانچ شروع ڪريو",
      "retakeBtn": "ٻيهر جانچ ڪريو",
      "submitBtn": "منهنجو نتيجو ڏيکاريو",
      "resetBtn": "جواب صاف ڪريو",
      "printBtn": "پرنٽ / خلاصو محفوظ ڪريو",
      "answeredOf": "جواب ڏنا ويا",
      "unansweredAlert": "نتيجو ڏسڻ کان اڳ مهرباني ڪري سڀني سوالن جا جواب ڏيو.",
      "resultTitle": "توهان جي خود جانچ جو خلاصو",
      "scoreLabel": "ڪل اسڪور",
      "severityLabel": "اسڪريننگ اشارو",
      "guidanceLabel": "مددگار اڳيان قدم",
      "disclaimerTitle": "اهم اطلاع",
      "disclaimerText": "هي خود جانچ صرف شروعاتي آگاهي لاءِ آهي، طبي تشخيص ناهي. مهرباني ڪري ڊاڪٽر سان صلاح ڪريو.",
      "item9AlertTitle": "توهان اڪيلا ناهيو — فوري مدد موجود آهي",
      "item9AlertDesc": "توهان پنهنجو پاڻ کي نقصان پهچائڻ جا خيال ظاهر ڪيا آهن. مهرباني ڪري فوراً Tele-MANAS 14416 (مفت، 24×7) تي ڪال ڪريو يا ڊاڪٽر سان ڳالهايو."
    },
    "gad7": {
      "name": "ڳڻتي جي جانچ (GAD-7)",
      "shortName": "GAD-7 ڳڻتي",
      "badge": "7 سوال • گذريل 2 هفتا",
      "desc": "عام ڳڻتي، بيچيني ۽ ڪم جي دٻاءُ جي جانچ ڪري ٿو.",
      "timeframe": "گذريل 2 هفتن ۾ هيٺين مسئلن توهان کي ڪيترا دفعا پريشان ڪيو؟",
      "options": [
        "بلڪل نه (0)",
        "ڪجهه ڏينهن (1)",
        "اڌ کان وڌيڪ ڏينهن (2)",
        "تقريبن روزانو (3)"
      ],
      "questions": [
        "گهٻراهٽ، ڳڻتي يا دٻاءُ محسوس ڪرڻ",
        "ڳڻتي کي روڪڻ يا ضابطي ۾ رکڻ کان قاصر رهڻ",
        "مختلف شين بابت گهڻي ڳڻتي ڪرڻ",
        "آرام ڪرڻ ۾ ڏکيائي محسوس ڪرڻ",
        "ايترو بيچين رهڻ جو سڪون سان ويهڻ مشڪل ٿئي",
        "آسانيءَ سان چڙجڻ يا ڪاوڙجڻ",
        "خوف محسوس ڪرڻ ڄڻ ڪجهه خراب ٿيڻ وارو آهي"
      ],
      "bands": [
        {
          "label": "گهٽ ڳڻتي (0–4)",
          "advice": "ڳڻتي گهٽ آهي. سٺي ننڊ ۽ ڪم دوران ننڍو وقفو جاري رکو."
        },
        {
          "label": "هلڪي ڳڻتي (5–9)",
          "advice": "هلڪي ڳڻتي آهي. گهري ساهه کڻڻ جي مشق ڪريو."
        },
        {
          "label": "وچولي ڳڻتي (10–14)",
          "advice": "وچولي ڳڻتي آهي. ڊاڪٽر يا Tele-MANAS (14416) سان رابطو ڪريو."
        },
        {
          "label": "شديد ڳڻتي (15–21)",
          "advice": "شديد ڳڻتي آهي. مهرباني ڪري فوري طبي مدد يا Tele-MANAS 14416 وٺو."
        }
      ]
    },
    "phq9": {
      "name": "اداسي جي جانچ (PHQ-9)",
      "shortName": "PHQ-9 اداسي",
      "badge": "9 سوال • گذريل 2 هفتا",
      "desc": "اداسي، دلچسپي جي گهٽتائي، ٿڪاوٽ ۽ ننڊ/بک جي تبديلي جانچي ٿو.",
      "timeframe": "گذريل 2 هفتن ۾ هيٺين مسئلن توهان کي ڪيترا دفعا پريشان ڪيو؟",
      "options": [
        "بلڪل نه (0)",
        "ڪجهه ڏينهن (1)",
        "اڌ کان وڌيڪ ڏينهن (2)",
        "تقريبن روزانو (3)"
      ],
      "questions": [
        "ڪمن ۾ گهٽ دلچسپي يا خوشي محسوس ڪرڻ",
        "اداس، مايوس يا نااميد محسوس ڪرڻ",
        "ننڊ اچڻ ۾ ڏکيائي يا گهڻو سمهڻ",
        "ٿڪاوٽ يا گهٽ طاقت محسوس ڪرڻ",
        "بک نه لڳڻ يا گهڻو کائڻ",
        "پنهنجي باري ۾ خراب محسوس ڪرڻ يا ناڪام سمجهڻ",
        "اخبار پڙهڻ يا ٽي وي ڏسڻ ۾ ڌيان نه لڳڻ",
        "ٻين کي محسوس ٿئي ايترو آهستي هلڻ/ڳالهائڻ يا گهڻو بيچين ٿي گهمڻ",
        "مري وڃڻ بهتر يا پاڻ کي نقصان پهچائڻ جا خيال اچڻ"
      ],
      "bands": [
        {
          "label": "گهٽ يا نه (0–4)",
          "advice": "علامتون گهٽ آهن. متوازن کاڌو ۽ آرام جاري رکو."
        },
        {
          "label": "هلڪي اداسي (5–9)",
          "advice": "هلڪيون علامتون آهن. هلڻ ۽ گهر وارن سان ڳالهائڻ مددگار ثابت ٿيندو."
        },
        {
          "label": "وچولي اداسي (10–14)",
          "advice": "وچوليون علامتون آهن. ڊاڪٽر يا Tele-MANAS (14416) سان صلاح ڪريو."
        },
        {
          "label": "وچولي-شديد اداسي (15–19)",
          "advice": "جلد ڊاڪٽر يا Tele-MANAS 14416 سان رابطو ڪريو."
        },
        {
          "label": "شديد اداسي (20–27)",
          "advice": "مهرباني ڪري فوري طبي مدد وٺو ۽ Tele-MANAS 14416 تي ڪال ڪريو."
        }
      ]
    },
    "who5": {
      "name": "ڀلائي جو اشاريو (WHO-5)",
      "shortName": "WHO-5 ڀلائي",
      "badge": "5 سوال • گذريل 2 هفتا",
      "desc": "مثبت ذهني توانائي، سڪون ۽ روزاني دلچسپي ماپي ٿو.",
      "timeframe": "گذريل ٻن هفتن ۾ توهان هر جملي موجب ڪيئن محسوس ڪيو، چونڊيو.",
      "options": [
        "هر وقت (5)",
        "گهڻو وقت (4)",
        "اڌ کان وڌيڪ وقت (3)",
        "اڌ کان گهٽ وقت (2)",
        "ڪجهه وقت (1)",
        "ڪڏهن به نه (0)"
      ],
      "questions": [
        "مون خوش ۽ سٺي مزاج ۾ محسوس ڪيو آهي",
        "مون پرسڪون ۽ دٻاءُ کان آزاد محسوس ڪيو آهي",
        "مون چست ۽ توانا محسوس ڪيو آهي",
        "مان صبح جو تازو ۽ آرامده محسوس ڪري اٿيو آهيان",
        "منهنجي روزاني زندگي دلچسپ شين سان ڀريل رهي آهي"
      ],
      "bands": [
        {
          "label": "اعليٰ ڀلائي (70–100%)",
          "advice": "توهان جي ذهني ڀلائي مضبوط آهي. اها سٺي عادت برقرار رکو."
        },
        {
          "label": "وچولي ڀلائي (51–69%)",
          "advice": "وچولي ڀلائي. آرام ۽ ڳالهه ٻولهه لاءِ وقت ڪڍو."
        },
        {
          "label": "گهٽيل ڀلائي (29–50%)",
          "advice": "50% يا گهٽ اسڪور گهٽ ڀلائي ڏيکاري ٿو. PHQ-9 جانچ ڪريو ۽ Tele-MANAS (14416) تي ڳالهايو."
        },
        {
          "label": "گهٽ ڀلائي (0–28%)",
          "advice": "مهرباني ڪري ڊاڪٽر يا Tele-MANAS 14416 (مفت، 24×7) سان رابطو ڪريو."
        }
      ]
    },
    "k10": {
      "name": "نفسياتي دٻاءُ پيمانو (K10)",
      "shortName": "K10 دٻاءُ",
      "badge": "10 سوال • گذريل 30 ڏينهن",
      "desc": "گذريل مهيني جي ٿڪاوٽ، گهٻراهٽ ۽ ذهني دٻاءُ جو اندازو لڳائي ٿو.",
      "timeframe": "گذريل 30 ڏينهن ۾، توهان ڪيترا دفعا محسوس ڪيو ته توهان...",
      "options": [
        "ڪڏهن به نه (1)",
        "ٿورو وقت (2)",
        "ڪجهه وقت (3)",
        "گهڻو وقت (4)",
        "هر وقت (5)"
      ],
      "questions": [
        "...بنا ڪنهن سبب جي ٿڪل هئا؟",
        "...گهٻرايل هئا؟",
        "...ايترو گهٻرايل جو ڪا به شيءِ سڪون نه ڏئي سگهي؟",
        "...نااميد هئا؟",
        "...بيچين يا بيقرار هئا؟",
        "...ايترو بيچين جو سڪون سان ويهي نه سگهيا؟",
        "...اداس هئا؟",
        "...هر ڪم ۾ تمام گهڻي محنت لڳندي هئي؟",
        "...ايترو ڏکويل جو ڪا به شيءِ خوش نه ڪري سگهي؟",
        "...پاڻ کي بيڪار سمجهندا هئا؟"
      ],
      "bands": [
        {
          "label": "گهٽ دٻاءُ — صحتمند (10–19)",
          "advice": "ذهني دٻاءُ گهٽ آهي. ڪم ۽ زندگي جو توازن برقرار رکو."
        },
        {
          "label": "هلڪو ذهني دٻاءُ (20–24)",
          "advice": "هلڪو دٻاءُ آهي. ننڊ ۽ آرام کي ترجيح ڏيو."
        },
        {
          "label": "وچولو ذهني دٻاءُ (25–29)",
          "advice": "وچولو دٻاءُ آهي. ڊاڪٽر يا Tele-MANAS (14416) سان صلاح ڪريو."
        },
        {
          "label": "شديد ذهني دٻاءُ (30–50)",
          "advice": "شديد دٻاءُ آهي. مهرباني ڪري فوري مدد وٺو يا Tele-MANAS 14416 تي ڪال ڪريو."
        }
      ]
    }
  }
};
