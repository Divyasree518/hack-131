import React, { useState, useEffect, useRef } from 'react';

const LANGUAGE_MAP = {
  'en': { name: 'English', code: 'en-IN' },
  'hi': { name: 'Hindi', code: 'hi-IN' },
  'te': { name: 'Telugu', code: 'te-IN' },
  'kn': { name: 'Kannada', code: 'kn-IN' },
  'ta': { name: 'Tamil', code: 'ta-IN' },
};

const WELLNESS_PLANS = {
  sugar: {
    'en': "🚨 **EMERGENCY RED FLAGS:**\n• Extreme thirst, frequent urination, and confusion.\n• Fruity-smelling breath (sign of Ketoacidosis).\n• Persistent blood glucose levels >300 mg/dL.\n• Sudden vision changes or extreme fatigue.\n\n🍎 **DEEP DIET PROTOCOL:**\n• **Golden Rule:** The 'Plate Method'. Fill 1/2 with non-starchy vegetables (spinach, broccoli), 1/4 with lean protein (beans, chicken), and 1/4 with complex grains (brown rice).\n• **Strictly Limit:** White bread, sugary sodas, deep-fried snacks, and excessive fruit juices.\n\n💊 **MEDICINE GUIDELINES:**\n• First-line: Metformin (Consult physician for dosage).\n• Always carry 15g of fast-acting glucose (tabs/honey) for hypoglycemia (drops).\n\n⚡ **EXERCISE INTENSITY:**\n• Aim for 150 minutes of moderate-intensity cardio per week.\n• **RPE Scale:** Keep effort at 5–6/10 (you can talk but not sing).\n• Strength training 2x weekly improves insulin sensitivity.\n\n📋 **CLINICAL SUGGESTIONS:**\n• Periodic HbA1c testing every 3 months.\n• Daily foot exams; check for minor cuts or sores that heal slowly.",
    'hi': "🚨 **आपातकालीन संकेत (Emergency):**\n• अत्यधिक प्यास, बार-बार पेशाब और भ्रम।\n• सांस से फलों जैसी गंध (कीटोएसिडोसिस का संकेत)।\n• ब्लड शुगर लेवल का लगातार >300 mg/dL रहना।\n• अचानक धुंधला दिखना या अत्यधिक थकान।\n\n🍎 **गहन आहार नियम (Diet):**\n• **प्लेट विधि:** आधी प्लेट हरी सब्जियां, 1/4 प्लेट प्रोटीन, और 1/4 प्लेट साबुत अनाज रखें।\n• **परहेज:** सफेद ब्रेड, मीठे पेय, तला हुआ खाना और जूस से दूर रहें।\n\n💊 **दवा संबंधी जानकारी:**\n• प्राथमिक: मेटफॉर्मिन (खुराक के लिए डॉक्टर से पूछें)।\n• शुगर कम होने पर 15 ग्राम ग्लूकोज हमेशा पास रखें।\n\n⚡ **व्यायाम प्रोटोकॉल:**\n• सप्ताह में 150 मिनट मध्यम व्यायाम (जैसे तेज चलना)।\n• व्यायाम के दौरान थकान का स्तर 5-6/10 रखें (बात कर सकें लेकिन गा न सकें)।\n\n📋 **नैदानिक सुझाव:**\n• हर 3 महीने में HbA1c टेस्ट कराएं।\n• पैरों की समस्याओं या घावों के लिए रोज जांच करें।",
    'te': "🚨 **అత్యవసర సంకేతాలు:**\n• తీవ్రమైన దాహం & భ్రమ. గ్లూకోజ్ >300 mg/dL కంటే ఎక్కువ ఉండటం.\n\n🍎 **ఆహార నియమావళి:**\n• 1/2 ప్లేట్ కూరగాయలు, 1/4 ప్రోటీన్. తెల్ల అన్నం & కూల్ డ్రింక్స్ వద్దు.\n\n💊 **మందులు:**\n• మెట్‌ఫార్మిన్ (ప్రేస్క్రిప్షన్ ప్రకారం).\n\n⚡ **వ్యాయామం:**\n• వారానికి 150 నిమిషాల వ్యాయామం.\n\n📋 **సూచనలు:**\n• ప్రతి 3 నెలలకు HbA1c టెస్ట్.",
    'kn': "🚨 **ತುರ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ:**\n• ಅತಿಯಾದ ಬಾಯಾರಿಕೆ ಮತ್ತು ಗೊಂದಲ. ಸಕ್ಕರೆ ಮಟ್ಟ >300 mg/dL ಸ್ಥಿರವಾಗಿದ್ದರೆ.\n\n🍎 **ಆಹಾರ ಶಿಷ್ಟಾಚಾರ:**\n• 1/2 ಭಾಗ ತರಕಾರಿ, 1/4 ಭಾಗ ಪ್ರೋಟೀನ್. ಬಿಳಿ ಅಕ್ಕಿ & ಸಕ್ಕರೆ ಪಾನೀಯಗಳನ್ನು ತಪ್ಪಿಸಿ.\n\n💊 **ಔಷಧಿಗಳು:**\n• ಮೆಟ್‌ಫಾರ್ಮಿನ್ (ವೈದ್ಯರ ಸಲಹೆಯಂತೆ).\n\n⚡ **ವ್ಯಾಯಾಮ:**\n• ವಾರಕ್ಕೆ 150 ನಿಮಿಷ ಸಾಧಾರಣ ವ್ಯಾಯಾಮ.\n\n📋 **ಸಲಹೆಗಳು:**\n• ಪ್ರತಿ 3 ತಿಂಗಳಿಗೊಮ್ಮೆ HbA1c ಪರೀಕ್ಷೆ.",
    'ta': "🚨 **அவசர அறிகுறிகள்:**\n• அதிக தாகம் மற்றும் குழப்பம். சர்க்கரை அளவு >300 mg/dL இருந்தால்.\n\n🍎 **உணவு நெறிமுறை:**\n• 1/2 தட்டு காயறிகள், 1/4 புரதம். வெள்ளை சாதம் & இனிப்பான பானங்கள் தவிர்க்கவும்.\n\n💊 **மருந்துகள்:**\n• மெட்ஃபார்மின் (பரிந்துரைக்கப்பட்டது).\n\n⚡ **உடற்பயிற்சி:**\n• வாரத்திற்கு 150 நிமிடம் மிதமான பயிற்சி.\n\n📋 **பரிந்துரைகள்:**\n• 3 மாதங்களுக்கு ஒருமுறை HbA1c சோதனை."
  },
  pressure: {
    'en': "🚨 **EMERGENCY RED FLAGS:**\n• Sudden severe headache ('worst of life').\n• Chest pain radiating to left arm or jaw.\n• Sudden numbness or weakness, especially on one side.\n• BP readings exceeding 180/120 mmHg (Crisis).\n\n🍎 **DEEP DIET PROTOCOL:**\n• **DASH Diet:** High potassium foods like bananas, spinach, and beans.\n• **Sodium Watch:** Strictly limit to <1,500 mg per day. Avoid pickles, papad, and canned foods.\n\n💊 **MEDICINE GUIDELINES:**\n• Common: Lisinopril, Amlodipine, or Telmisartan.\n• Take at the exact same time each day (Morning preferred).\n\n⚡ **EXERCISE INTENSITY:**\n• High-volume aerobic exercise (walking, swimming) reduces systolic BP.\n• **Warning:** Avoid holding breath during lifting (Valsalva maneuver).\n\n📋 **CLINICAL SUGGESTIONS:**\n• Record BP at 9 AM and 9 PM for 3 days before doctor visits.\n• Maintain a healthy BMI (18.5–24.9) to reduce arterial load.",
    'hi': "🚨 **आपातकालीन संकेत (Emergency):**\n• अचानक तेज सिरदर्द ('जीवन का सबसे बुरा सिरदर्द')।\n• सीने में दर्द जो बाएं हाथ या जबड़े तक फैले।\n• शरीर के एक हिस्से में अचानक सुन्नता या कमजोरी।\n• बीपी का 180/120 mmHg से अधिक होना।\n\n🍎 **गहन आहार नियम (Diet):**\n• **DASH डाइट:** केले, पालक और बीन्स जैसे पोटेशियम युक्त खाद्य पदार्थ लें।\n• **नमक नियम:** प्रतिदिन 1,500mg से कम नमक। अचार और पापड़ से बचें।\n\n💊 **दवा संबंधी जानकारी:**\n• सामान्य: लिसिनोप्रिल या एम्लोदीपाइन।\n• रोज एक ही समय पर दवा लें (सुबह सबसे अच्छा)।\n\n⚡ **व्यायाम प्रोटोकॉल:**\n• एरोबिक व्यायाम (पैदल चलना, तैरना) बीपी कम करने में मदद करता है।\n• भारी वजन उठाते समय सांस न रोकें।\n\n📋 **नैदानिक सुझाव:**\n• बीपी को सुबह 9 और रात 9 बजे मापें।\n• बीएमआई को 18.5–24.9 के बीच बनाए रखें।",
    'te': "🚨 **అత్యవసర సంకేతాలు:**\n• తీవ్రమైన తలనొప్పి. గుండె నొప్పి. బిపి >180/120 mmHg దాటడం.\n\n🍎 **ఆహార నియమావళి:**\n• పొటాషియం పండ్లు. ఉప్పు రోజుకు 1500mg లోపు.\n\n💊 **మందులు:**\n• టెల్మిసార్టాన్ (ప్రేస్క్రిప్షన్ ప్రకారం).\n\n⚡ **వ్యాయామం:**\n• ప్రతిరోజూ 30 నిమిషాల నడక.\n\n📋 **క్లినికల్ సూచనలు:**\n• ప్రతిరోజూ బిపి ట్రాక్ చేయండి.",
    'kn': "🚨 **ತುರ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ:**\n• ತೀವ್ರ ತಲೆನೋವು. ಬಿಪಿ >180/120 mmHg ತಲುಪಿದರೆ.\n\n🍎 **ಆಹಾರ ಶಿಷ್ಟಾಚಾರ:**\n• DASH ಆಹಾರ ಕ್ರಮ. ಉಪ್ಪು ಬಳಕೆ ಕಡಿಮೆ ಮಾಡಿ.\n\n💊 **ಔಷಧಿಗಳು:**\n• ಲಿಸಿನೊಪ್ರಿಲ್ (ವೈದ್ಯರ ಸಲಹೆಯಂತೆ).\n\n⚡ **ವ್ಯಾಯಾಮ:**\n• ಪ್ರತಿದิน 30 ನಿಮಿಷ ಈಜು ಅಥವಾ ನడಿಗೆ.\n\n📋 **ಸಲಹೆಗಳು:**\n• ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ರಾತ್ರಿ ಬಿಪಿ ಪರೀಕ್ಷಿಸಿ.",
    'ta': "🚨 **அவசர அறிகுறிகள்:**\n• திடீர் தலைவலி. ரத்த அழுத்தம் >180/120 mmHg இருந்தால்.\n\n🍎 **உணவு நெறிமுறை:**\n• DASH உணவுமுறை. அதிக உப்பு தவிர்க்கவும்.\n\n💊 **மருந்துகள்:**\n• டெல்மிசார்டன் (பரிந்துரைக்கப்பட்டது).\n\n⚡ **உடற்பயிற்சி:**\n• தினமும் 30 நிமிடம் நடைப்பயிற்சி.\n\n📋 **பரிந்துரைகள்:**\n• தினமும் ரத்த அழுத்தத்தை பரிசோதிக்கவும்."
  },
  heart: {
    'en': "🚨 **EMERGENCY RED FLAGS:**\n• Pressure/tightness in center of chest lasting minutes.\n• Cold sweat combined with shortness of breath.\n• Fainting or extreme dizziness upon standing.\n\n🍎 **DEEP DIET PROTOCOL:**\n• **Prioritize:** Omega-3 fatty acids (salmon, walnuts, flax), dark berries.\n• **Eliminate:** Industrial trans fats (bakery items) and excessive saturated fats (red meats).\n\n💊 **MEDICINE GUIDELINES:**\n• Atorvastatin for plaque management.\n• Daily 81mg Aspirin (only if directed by a cardiologist).\n\n⚡ **EXERCISE INTENSITY:**\n• Cardiac Rehab standard: Steady-state cardio.\n• **Limit:** Never exceed 60–70% of maximum heart rate without clearance.\n\n📋 **CLINICAL SUGGESTIONS:**\n• Lipoprotein/Lipid profile (Cholesterol) every 6 months.\n• Limit sedentary time; stand up every 45–60 minutes.",
    'hi': "🚨 **आपातकालीन संकेत (Emergency):**\n• छाती के बीच में दबाव या जकड़न।\n• ठंडे पसीने के साथ सांस लेने में तकलीफ।\n• खड़े होने पर बेहोशी या अत्यधिक चक्कर आना।\n\n🍎 **गहन आहार नियम (Diet):**\n• **प्राथमिकता:** ओमेगा-3 (अखरोट, अलसी), डार्क बेरीज।\n• **परहेज:** बेकरी आइटम और लाल मांस (Saturated Fat) को बंद करें।\n\n💊 **दवा संबंधी जानकारी:**\n• कोलेस्ट्रॉल के लिए एटोरवास्टेटिन।\n• हृदय रोग विशेषज्ञ की सलाह पर ही एस्पिरिन लें।\n\n⚡ **व्यायाम प्रोटोकॉल:**\n• हल्की कार्डियो; धड़कन को 60-70% से ज्यादा न बढ़ाएं।\n• चक्कर आने पर तुरंत रुकें।\n\n📋 **नैदानिक सुझाव:**\n• हर 6 महीने में लिपिड प्रोफाइल टेस्ट कराएं।\n• लगातार 1 घंटे से ज्यादा बैठने से बचें।",
    'te': "🚨 **అత్యవసర సంకేతాలు:**\n• చేతులు లేదా దవడ వరకు వ్యాపించే నొప్పి. శ్వాస ఇబ్బంది.\n\n🍎 **ఆహార నియమావళి:**\n• ఒమేగా-3 ఆహారాలు. జంక్ ఫుడ్ వద్దు.\n\n💊 **మందులు:**\n• స్టాటిన్స్ (వైద్యుని సంప్రదించండి).\n\n⚡ **వ్యాయామం:**\n• మెల్లని వ్యాయామం.\n\n📋 **క్లినికల్ సూచనలు:**\n• కొలెస్ట్రాల్ పరీక్ష తప్పనిసరి.",
    'kn': "🚨 **ತುರ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ:**\n• ಎದೆ నోವು ಮತ್ತು ಬೆವರು. ಉಸಿರಾಟದ ತೊಂದರೆ.\n\n🍎 **ಆಹಾರ ಶಿಷ್ಟಾಚಾರ:**\n• ಒಮೆಗా-3 ಹಣ್ಣುಗಳು. ಬೇಕರಿ ಪದಾರ್ಥಗಳು ಬೇಡ.\n\n💊 **ಔಷಧಿಗಳು:**\n• ಅಟೋರ್ವಾಸ್ಟಾಟಿನ್ (ಸలಹೆ ಮೇರೆಗೆ).\n\n⚡ **ವ್ಯಾಯಾಮ:**\n• ಲಘು ಕಾರ್ಡಿಯೋ ವ್ಯಾಯಾಮ ಮಾತ್ರ ಮಾಡಿ.\n\n📋 **ಸಲಹೆಗಳು:**\n• 6 ತಿಂಗಳಿಗೊಮ್ಮೆ ಲಿಪಿಡ್ ಪ್ರೊಫೈಲ್ ಪರೀಕ್ಷಿಸಿ.",
    'ta': "🚨 **அவசர அறிகுறிகள்:**\n• நெஞ்சு இறுக்கம். மூச்சுத்திணறல்.\n\n🍎 **உணவு நெறிமுறை:**\n• ஒமேகா-3 உணவுகள். வறுத்த உணவுகள் தவிர்க்கவும்.\n\n💊 **மருந்துகள்:**\n• ஸ்டேடின்கள் (நிபுணரை அணுகவும்).\n\n⚡ **உடற்பயிற்சி:**\n• மெதுவான நடைப்பயிற்சி.\n\n📋 **பரிந்துரைகள்:**\n• கொலஸ்ட்ரால் அளவை அடிக்கடி சோதிக்கவும்."
  },
  kidney: {
    'en': "🚨 **EMERGENCY RED FLAGS:**\n• Sudden inability to urinate.\n• Massive swelling in face, eyes, or lower legs.\n• Unexplained hiccups or persistent urea smell in breath.\n\n🍎 **DEEP DIET PROTOCOL:**\n• **Renal Diet:** Low protein, controlled phosphorus (avoid sodas), controlled potassium (limited bananas/tomatoes).\n• **Strictly Limit:** High-sodium processed meats and frozen meals.\n\n💊 **MEDICINE GUIDELINES:**\n• **Caution:** Avoid NSAIDs (Ibuprofen, Naproxen) as they damage kidneys.\n• Specific multivitamins and iron based on Renal stage.\n\n⚡ **EXERCISE INTENSITY:**\n• Low-impact walking or Tai Chi.\n• **Warning:** Avoid excessive dehydration during workouts; monitor fluid loss.\n\n📋 **CLINICAL SUGGESTIONS:**\n• GFR/Creatinine/Urea monitoring every 3–6 months.\n• Strictly record daily water and fluid intake.",
    'hi': "🚨 **आपातकालीन संकेत (Emergency):**\n• अचानक पेशाब बंद होना।\n• चेहरे, आंखों या पैरों में भारी सूजन।\n• सांस में यूरिया जैसी बदबू।\n\n🍎 **गहन आहार नियम (Diet):**\n• **किडनी डाइट:** कम प्रोटीन, फॉस्फोरस (कोल्ड ड्रिंक्स से बचें) और कम पोटेशियम (टमाटर/केले सीमित करें)।\n• **परहेज:** पैकेज्ड मीट और फ्रोजन फूड से बचें।\n\n💊 **दवा संबंधी जानकारी:**\n• **चेतावनी:** दर्द निवारक (आईबुप्रोफेन) न लें, ये किडनी को नुकसान पहुंचाते हैं।\n• डॉक्टर द्वारा बताई गई मल्टीविटामिन ही लें।\n\n⚡ **व्यायाम प्रोटोकॉल:**\n• हल्का व्यायाम (ताई ची या धीमी पैदल चाल)।\n• व्यायाम के दौरान शरीर में पानी की कमी न होने दें।\n\n📋 **नैदानिक सुझाव:**\n• हर 3-6 महीने में क्रिएटिनिन/जीएफआर टेस्ट।\n• पानी के सेवन का पूरा हिसाब रखें।",
    'te': "🚨 **అత్యవసర సంకేతాలు:**\n• మూత్ర విసర్జన నిలిచిపోవడం. ముఖం వాపు.\n\n🍎 **ఆహార నియమావళి:**\n• ఉల్లిపాయలు, క్యాలీఫ్లవర్. అరటిపండ్లు వద్దు.\n\n💊 **మందులు:**\n• పెయిన్ కిల్లర్స్ వాడకండి.\n\n⚡ **వ్యాయామం:**\n• నెమ్మదిగా నడవడం.\n\n📋 **క్లినికల్ సూచనలు:**\n• ప్రతి 3 నెలలకు కిడ్నీ పరీక్షలు.",
    'kn': "🚨 **ತುರ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ:**\n• ಮೂತ್ರ ನಿಲ್ಲುವುದು. ಕಾಲು ಮತ್ತು ಮುಖದಲ್ಲಿ ಊತ.\n\n🍎 **ಆಹಾರ ಶಿಷ್ಟಾಚಾರ:**\n• ಹೂಕೋಸು, ಈರುಳ್ಳಿ. ಬಾಳೆಹಣ್ಣು & ಆಲೂಗಡ್ಡೆ ಬೇಡ.\n\n💊 **ಔಷಧಿಗಳು:**\n• ನೋವು ನಿವಾರಕಗಳಿಂದ ದೂರವಿರಿ.\n\n⚡ **ವ್ಯಾಯಾಮ:**\n• ಲಘು ನಡಿಗೆ ಮಾತ್ರ ಮಾಡಿ.\n\n📋 **ಸಲಹೆಗಳು:**\n• ಕ್ರಿಯೇಟಿನೈನ್ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳಿ.",
    'ta': "🚨 **அவசர அறிகுறிகள்:**\n• சிறுநீர் கழிப்பதில் சிக்கல். முகம் வீக்கம்.\n\n🍎 **உணவு நெறிமுறை:**\n• காலிஃபிளவர், வெங்காயம். தக்காளி தவிர்க்கவும்.\n\n💊 **மருந்துகள்:**\n• வலி நிவாரணிகளை தவிர்க்கவும்.\n\n⚡ **உடற்பயிற்சி:**\n• மெதுவான நடைப்பயிற்சி.\n\n📋 **பரிந்துரைகள்:**\n• அடிக்கடி சிறுநீரக பரிசோதனை செய்யவும்."
  },
  default: {
    'en': "🚨 **GENERAL WARNINGS:**\n• Unexplained rapid weight loss/gain.\n• Constant dizziness or sudden vision fog.\n\n🍎 **BALANCED PROTOCOL:**\n• Use the 'Plate Rule': 50% non-starchy veggies, 25% lean protein, 25% whole grains.\n• Hydration: Drink 2.5–3 liters of pure water daily.\n\n⚡ **ACTIVITY:**\n• 30 minutes of brisk walking, 5 days per week.\n• Avoid sitting for more than 2 hours consecutively.\n\n📋 **HABITS:**\n• Prioritize consistent 7–8 hours of high-quality sleep.\n• Annual screening of blood pressure, glucose, and LDL.",
    'hi': "🚨 **सामान्य चेतावनी:**\n• अचानक वजन कम होना या बढ़ना।\n• लगातार चक्कर आना या धुंधला दिखना।\n\n🍎 **संतुलित आहार नियम:**\n• 'प्लेट नियम' का पालन करें: 50% सब्जियां, 25% प्रोटीन, 25% साबुत अनाज।\n• रोजाना 2.5-3 लीटर शुद्ध पानी पिएं।\n\n⚡ **गतिविधि:**\n• सप्ताह में 5 दिन 30 मिनट तेज चलें।\n• लगातार 2 घंटे से ज्यादा न बैठें।\n\n📋 **आदतें:**\n• 7-8 घंटे की गहरी नींद लें।\n• सालाना बीपी और शुगर की जांच कराएं।",
    'te': "🚨 **హెచ్చరిక:**\n• అలసట లేదా మైకం.\n\n🍎 **ఆహారం:**\n• సమతుల్య ఆహారం తీసుకోండి.\n\n⚡ **కదలిక:**\n• ప్రతిరోజూ 30 నిమిషాల వ్యాయామం.\n\n📋 **అలవాట్లు:**\n• మంచి నిద్ర అవసరం.",
    'kn': "🚨 **ಎಚ್ಚರಿಕೆ:**\n• ದಣಿವು ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ.\n\n🍎 **ಆಹಾರ:**\n• ಸಮತೋಲಿತ ಆಹಾರ ಕ್ರಮ.\n\n⚡ **ಚಟುವಟಿಕೆ:**\n• ಪ್ರತಿದಿನ 30 ನಿಮಿಷ ನಡಿಗೆ.\n\n📋 **ಅಭ್ಯಾಸಗಳು:**\n• 7–8 ಗಂಟೆಗಳ ನಿದ್ರೆ ಮಾಡುವುದು.",
    'ta': "🚨 **எச்சரிக்கை:**\n• தொடர்ச்சியான சோர்வு அல்லது மயக்கம்.\n\n🍎 **உணவுமுறை:**\n• சமச்சீர் உணவை உட்கொள்ளுங்கள்.\n\n⚡ **செயல்பாடு:**\n• தினமும் 30 நிமிடம் உடற்பயிற்சி.\n\n📋 **பழக்கங்கள்:**\n• நல்ல உறக்கம் அவசியம்."
  }
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'AI Clinical Wellness Assistant Initialized. State symptoms or chronic conditions.', lang: 'en' }
  ]);
  const [input, setInput] = useState('');
  const [lang, setLang] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const speakText = (text, languageCode) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[•🚨🍎💊⚡📋]/g, ''));
      utterance.lang = languageCode;
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const synthesizeResponse = (userText, selectedLang) => {
    const textLower = userText.toLowerCase();
    
    let category = 'default';
    if (textLower.includes('sugar') || textLower.includes('diabet') || textLower.includes('మధుమేహం') || textLower.includes('ಮಧುಮೇಹ') || textLower.includes('சர்க்கரை') || textLower.includes('मधुमेह') || textLower.includes('चीनी')) {
      category = 'sugar';
    } else if (textLower.includes('pressure') || textLower.includes('bp') || textLower.includes('hypertension') || textLower.includes('రక్తపోటు') || textLower.includes('రక్తదొత్తడ') || textLower.includes('అழுத்தம்') || textLower.includes('दबाव') || textLower.includes('तनाव') || textLower.includes('बीपी')) {
      category = 'pressure';
    } else if (textLower.includes('heart') || textLower.includes('cholesterol') || textLower.includes('గుండె') || textLower.includes('హృదయ') || textLower.includes('இதயம்') || textLower.includes('दिल') || textLower.includes('हृदय') || textLower.includes('कोलेस्ट्रॉल')) {
      category = 'heart';
    } else if (textLower.includes('kidney') || textLower.includes('renal') || textLower.includes('కిడ్నీ') || textLower.includes('ಮೂತ್ರಪಿಂಡ') || textLower.includes('சிறுநீరகம்') || textLower.includes('गुర్దా') || textLower.includes('किडनी')) {
      category = 'kidney';
    }

    const replyText = WELLNESS_PLANS[category][selectedLang] || WELLNESS_PLANS['default'][selectedLang];
    
    setMessages(prev => [...prev, { sender: 'bot', text: replyText, lang: selectedLang }]);
    speakText(replyText, LANGUAGE_MAP[selectedLang].code);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: input, lang }]);
    synthesizeResponse(input, lang);
    setInput('');
  };

  const startVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition is not supported in this browser. Please use Chrome/Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGE_MAP[lang].code;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setMessages(prev => [...prev, { sender: 'user', text: transcript, lang }]);
      synthesizeResponse(transcript, lang);
    };
    recognition.onerror = (e) => {
      console.error("Speech Rec Error: ", e);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  if (!isOpen) {
    return (
      <button 
        className="btn btn-primary no-print"
        style={styles.floatingBtn}
        onClick={() => setIsOpen(true)}
      >
        <span style={{fontSize: '1.5rem'}}>🎙️</span> Consult Wellness Bot
      </button>
    );
  }

  return (
    <div className="panel no-print" style={styles.chatWindow}>
      <div style={styles.header}>
        <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
          <div style={styles.aiAvatar}>AI</div>
          <strong className="font-display" style={{fontSize: '1.1rem'}}>Wellness Copilot</strong>
        </div>
        <button className="btn btn-ghost" style={{padding: '4px 8px'}} onClick={() => setIsOpen(false)}>✕</button>
      </div>

      <div style={styles.toolbar}>
        <span style={{fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500}}>LOCALE:</span>
        <select 
          value={lang} 
          onChange={(e) => setLang(e.target.value)}
          style={styles.select}
        >
          {Object.entries(LANGUAGE_MAP).map(([key, val]) => (
            <option key={key} value={key}>{val.name}</option>
          ))}
        </select>
      </div>

      <div style={styles.messagesWrap}>
        <div style={styles.disclaimer}>
          ⚠️ AI advice is for information only. Consult a doctor for medical needs.
        </div>
        {messages.map((m, i) => (
          <div key={i} style={{
            ...styles.bubble, 
            alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', 
            background: m.sender === 'user' ? 'var(--color-brand)' : 'var(--bg-secondary)',
            color: m.sender === 'user' ? '#fff' : 'var(--text-main)',
            borderBottomRightRadius: m.sender === 'user' ? 0 : '12px',
            borderBottomLeftRadius: m.sender === 'bot' ? 0 : '12px',
            whiteSpace: 'pre-wrap'
          }}>
            {m.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={styles.inputArea}>
        <button 
          onClick={startVoiceInput} 
          className={`btn ${isListening ? 'btn-primary' : 'btn-outline'}`}
          style={{padding: '0.6rem', borderRadius: '50%'}}
          title="Voice Dictation"
        >
          🎤
        </button>
        <input 
          className="input-control"
          style={{flex: 1, borderRadius: '99px'}}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or speak symptoms..."
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="btn btn-primary" style={{padding: '0.6rem 1rem', borderRadius: '99px'}} onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

const styles = {
  floatingBtn: {
    position: 'fixed',
    bottom: '2rem', right: '2rem',
    padding: '1rem 1.5rem',
    borderRadius: '99px',
    boxShadow: 'var(--shadow-glow)',
    zIndex: 9999,
  },
  chatWindow: {
    position: 'fixed',
    bottom: '2rem', right: '2rem',
    width: '450px', height: '650px',
    padding: 0,
    display: 'flex', flexDirection: 'column',
    boxShadow: 'var(--shadow-lg), var(--shadow-glow)',
    zIndex: 9999,
  },
  header: {
    padding: '1rem 1.5rem',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: 'rgba(255,255,255,0.02)'
  },
  aiAvatar: {
    width: '32px', height: '32px',
    background: 'var(--color-brand)', color: '#fff',
    borderRadius: '8px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.8rem', fontWeight: 'bold'
  },
  toolbar: {
    padding: '0.5rem 1.5rem',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex', alignItems: 'center', gap: '0.5rem',
    background: 'rgba(0,0,0,0.1)'
  },
  select: {
    background: 'transparent',
    color: 'var(--text-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px', padding: '0.2rem 0.5rem',
    fontSize: '0.8rem', outline: 'none'
  },
  messagesWrap: {
    flex: 1, padding: '1.5rem',
    overflowY: 'auto',
    display: 'flex', flexDirection: 'column', gap: '1rem'
  },
  disclaimer: {
    fontSize: '0.75rem',
    color: 'var(--color-warning)',
    textAlign: 'center',
    background: 'rgba(255, 193, 7, 0.05)',
    padding: '0.5rem',
    borderRadius: '8px',
    border: '1px solid rgba(255, 193, 7, 0.1)',
    marginBottom: '0.5rem'
  },
  bubble: {
    padding: '0.8rem 1.2rem',
    borderRadius: '12px',
    maxWidth: '90%',
    fontSize: '0.9rem',
    lineHeight: 1.4,
    boxShadow: 'var(--shadow-sm)'
  },
  inputArea: {
    padding: '1rem',
    borderTop: '1px solid var(--border-color)',
    display: 'flex', gap: '0.5rem', alignItems: 'center',
    background: 'var(--bg-primary)'
  }
};

export default Chatbot;
