export const languages = [
  { code: "te-IN", label: "తెలుగు", english: "Telugu" },
  { code: "hi-IN", label: "हिन्दी", english: "Hindi" },
  { code: "en-IN", label: "English", english: "English" },
  { code: "ta-IN", label: "தமிழ்", english: "Tamil" },
  { code: "kn-IN", label: "ಕನ್ನಡ", english: "Kannada" }
];

export const copy = {
  "en-IN": {
    welcome: "Namaskaram! Welcome to BharatSathi. I can help you check and pay your electricity bill. How can I help you?",
    askNumber: "Sure! Please tell me your 10-digit electricity consumer number.",
    invalidNumber: "I couldn't find that consumer number. Please check the 10 digits and try again.",
    unclear: "I couldn't hear any clear speech. Check that your microphone is on and speak after tapping the mic, or type below.",
    voiceNetwork: "I couldn't connect to speech recognition. Check your internet connection or try again later. You can type below in the meantime.",
    speechUnavailable: "This device has no English speech voice. Install one in your system's speech settings.",
    speechPlaybackError: "I couldn't play the spoken response. Check your device volume and available speech voices.",
    notFound: "I couldn't find a demo bill for that number. Please check it and tell me again.",
    billIntro: (bill) => `Your electricity bill is ${bill.amount} rupees. The due date is ${new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. Would you like to pay now?`,
    paidBillIntro: (bill) => `Your electricity bill is ${bill.amount} rupees. The due date was ${new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. This bill has already been paid. No payment is needed.`,
    alreadyPaid: "This bill is already marked as paid. No payment is needed.",
    confirm: "Did I understand correctly? I can help you check your electricity bill.",
    confirmPay: "Please say yes to confirm this simulated payment, or no to cancel.",
    declined: "No problem. I've cancelled the payment. Your bill has not been changed.",
    processing: "Please wait while I process your simulated payment.",
    success: (id) => `Your payment was successful. Your transaction ID is ${id}. Thank you for using BharatSathi! This was a simulation; no money was taken.`,
    error: "I couldn't complete the simulated payment. Please try again.",
    needNumber: "Please tell me your 10-digit consumer number first.",
    yesNo: "Please say yes to confirm or no to cancel.",
    connection: "The demo service is offline. Your bill lookup and payment simulation can still work on this device.",
    micDenied: "Microphone access is unavailable. You can type or use the number pad instead.",
    intentYes: "Great. Please tell me your 10-digit electricity consumer number.",
    intentNo: "Okay. Tell me whenever you'd like help with your electricity bill."
  },
  "te-IN": {
    welcome: "నమస్కారం! భారత్‌సాథికి స్వాగతం. మీ విద్యుత్ బిల్లును చూడటానికి, చెల్లింపును అనుకరించటానికి నేను సహాయం చేస్తాను. ఎలా సహాయం చేయాలి?",
    askNumber: "సరే! మీ 10 అంకెల విద్యుత్ వినియోగదారు నంబర్ చెప్పండి.",
    invalidNumber: "ఆ వినియోగదారు నంబర్ దొరకలేదు. 10 అంకెలను చూసి మళ్లీ చెప్పండి.",
    unclear: "మీ మాటలు స్పష్టంగా వినిపించలేదు. మైక్రోఫోన్ ఆన్‌లో ఉందో చూసి మైక్ నొక్కిన తర్వాత మాట్లాడండి లేదా కింద టైప్ చేయండి.",
    voiceNetwork: "మాటలను గుర్తించే సేవతో కనెక్ట్ కాలేకపోయాను. ఇంటర్నెట్‌ను చూసి మళ్లీ ప్రయత్నించండి లేదా కింద టైప్ చేయండి.",
    speechUnavailable: "ఈ పరికరంలో తెలుగు వాయిస్ లేదు. ఇప్పటికి సమాధానాలు ఇంగ్లీష్‌లో వినిపిస్తాయి. తెలుగు వాయిస్ ఇన్‌స్టాల్ చేస్తే తెలుగులో వినవచ్చు.",
    speechPlaybackError: "వాయిస్ సమాధానం వినిపించలేదు. పరికర వాల్యూమ్, స్పీచ్ వాయిస్‌లను పరిశీలించండి.",
    notFound: "ఆ నంబర్‌కు డెమో బిల్లు దొరకలేదు. దయచేసి సరిచూసి మళ్లీ చెప్పండి.",
    billIntro: (bill) => `మీ విద్యుత్ బిల్లు ${bill.amount} రూపాయలు. చివరి తేదీ ${new Intl.DateTimeFormat("te-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. ఇప్పుడు చెల్లించాలనుకుంటున్నారా?`,
    paidBillIntro: (bill) => `మీ విద్యుత్ బిల్లు ${bill.amount} రూపాయలు. గడువు తేదీ ${new Intl.DateTimeFormat("te-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. ఈ బిల్లు ఇప్పటికే చెల్లించారు. మళ్లీ చెల్లించాల్సిన అవసరం లేదు.`,
    alreadyPaid: "ఈ బిల్లు ఇప్పటికే చెల్లించినట్లు ఉంది. మళ్లీ చెల్లించాల్సిన అవసరం లేదు.",
    confirm: "నేను సరిగ్గా అర్థం చేసుకున్నానా? మీ విద్యుత్ బిల్లు చూడటానికి నేను సహాయం చేయగలను.",
    confirmPay: "అనుకరణ చెల్లింపును నిర్ధారించడానికి అవును అని లేదా రద్దు చేయడానికి వద్దు అని చెప్పండి.",
    declined: "సరే. చెల్లింపును రద్దు చేశాను. మీ బిల్లులో మార్పు చేయలేదు.",
    processing: "మీ అనుకరణ చెల్లింపును ప్రాసెస్ చేస్తున్నాను. దయచేసి వేచి ఉండండి.",
    success: (id) => `మీ చెల్లింపు విజయవంతమైంది. లావాదేవీ ఐడి ${id}. భారత్‌సాథిని ఉపయోగించినందుకు ధన్యవాదాలు! ఇది అనుకరణ మాత్రమే; డబ్బు తీసుకోలేదు.`,
    error: "అనుకరణ చెల్లింపు పూర్తి కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
    needNumber: "ముందుగా మీ 10 అంకెల వినియోగదారు నంబర్ చెప్పండి.",
    yesNo: "నిర్ధారించడానికి అవును లేదా రద్దు చేయడానికి వద్దు అని చెప్పండి.",
    connection: "డెమో సేవ ఆఫ్‌లైన్‌లో ఉంది. ఈ పరికరంలో బిల్లు చూడటం, చెల్లింపు అనుకరణ పనిచేయవచ్చు.",
    micDenied: "మైక్రోఫోన్ అందుబాటులో లేదు. బదులుగా టైప్ చేయండి లేదా నంబర్ ప్యాడ్ వాడండి.",
    intentYes: "సరే. మీ 10 అంకెల విద్యుత్ వినియోగదారు నంబర్ చెప్పండి.",
    intentNo: "సరే. విద్యుత్ బిల్లు సహాయం కావాలనుకున్నప్పుడు చెప్పండి."
  },
  "hi-IN": {
    welcome: "नमस्कार! भारतसाथी में आपका स्वागत है। मैं आपका बिजली बिल देखने और भुगतान का सिमुलेशन करने में मदद कर सकता हूँ। बताइए, कैसे मदद करूँ?",
    askNumber: "ज़रूर! कृपया अपना 10 अंकों का बिजली उपभोक्ता नंबर बताइए।",
    invalidNumber: "यह उपभोक्ता नंबर नहीं मिला। 10 अंकों की जाँच करके फिर बताइए।",
    unclear: "आपकी आवाज़ साफ़ नहीं सुनाई दी। माइक चालू करके माइक दबाने के बाद बोलें, या नीचे टाइप करें।",
    voiceNetwork: "आवाज़ पहचान सेवा से कनेक्ट नहीं हो पाया। इंटरनेट जाँचकर फिर कोशिश करें, या नीचे टाइप करें।",
    speechUnavailable: "इस डिवाइस में हिंदी की आवाज़ नहीं है। अभी जवाब अंग्रेज़ी में सुनाई देंगे। हिंदी स्पीच वॉइस इंस्टॉल करने पर हिंदी में सुन सकेंगे।",
    speechPlaybackError: "जवाब की आवाज़ नहीं चल पाई। डिवाइस का वॉल्यूम और स्पीच वॉइस जाँचें।",
    notFound: "इस नंबर का डेमो बिल नहीं मिला। कृपया जाँचकर फिर बताइए।",
    billIntro: (bill) => `आपका बिजली बिल ${bill.amount} रुपये है। आख़िरी तारीख ${new Intl.DateTimeFormat("hi-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))} है। क्या आप अभी भुगतान करना चाहेंगे?`,
    paidBillIntro: (bill) => `आपका बिजली बिल ${bill.amount} रुपये है। आख़िरी तारीख ${new Intl.DateTimeFormat("hi-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))} थी। इस बिल का भुगतान हो चुका है। दोबारा भुगतान की ज़रूरत नहीं है।`,
    alreadyPaid: "यह बिल पहले से भुगतान किया हुआ है। दोबारा भुगतान की ज़रूरत नहीं है।",
    confirm: "क्या मैंने सही समझा? मैं आपका बिजली बिल देखने में मदद कर सकता हूँ।",
    confirmPay: "इस डेमो भुगतान की पुष्टि के लिए हाँ, या रद्द करने के लिए नहीं कहें।",
    declined: "ठीक है। भुगतान रद्द कर दिया है। आपके बिल में कोई बदलाव नहीं हुआ।",
    processing: "डेमो भुगतान हो रहा है। कृपया प्रतीक्षा करें।",
    success: (id) => `आपका भुगतान सफल रहा। ट्रांज़ैक्शन आईडी ${id} है। भारतसाथी इस्तेमाल करने के लिए धन्यवाद! यह केवल सिमुलेशन है; कोई पैसा नहीं लिया गया।`,
    error: "डेमो भुगतान पूरा नहीं हो सका। कृपया फिर से कोशिश करें।",
    needNumber: "पहले अपना 10 अंकों का उपभोक्ता नंबर बताइए।",
    yesNo: "पुष्टि के लिए हाँ या रद्द करने के लिए नहीं कहें।",
    connection: "डेमो सेवा ऑफ़लाइन है। इस डिवाइस पर बिल देखना और भुगतान सिमुलेशन फिर भी काम कर सकता है।",
    micDenied: "माइक्रोफ़ोन उपलब्ध नहीं है। आप टाइप कर सकते हैं या नंबर पैड इस्तेमाल कर सकते हैं।",
    intentYes: "ठीक है। अपना 10 अंकों का बिजली उपभोक्ता नंबर बताइए।",
    intentNo: "ठीक है। बिजली बिल में मदद चाहिए तो बताइए।"
  },
  "ta-IN": {
    welcome: "வணக்கம்! பாரத்சாதிக்கு வரவேற்கிறோம். மின்சாரக் கட்டணத்தைப் பார்க்கவும் பணம் செலுத்துவதைச் சோதிக்கவும் உதவுகிறேன். எப்படி உதவலாம்?",
    askNumber: "சரி! உங்கள் 10 இலக்க மின்சார நுகர்வோர் எண்ணைச் சொல்லுங்கள்.",
    invalidNumber: "அந்த நுகர்வோர் எண்ணைக் கண்டறிய முடியவில்லை. 10 இலக்கங்களைச் சரிபார்த்து மீண்டும் சொல்லுங்கள்.",
    unclear: "உங்கள் பேச்சு தெளிவாகக் கேட்கவில்லை. ஒலிவாங்கியைச் சரிபார்த்து மைக் பொத்தானை அழுத்திய பின் பேசவும் அல்லது கீழே தட்டச்சு செய்யவும்.",
    voiceNetwork: "பேச்சு அறிதல் சேவையுடன் இணைக்க முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலவும் அல்லது கீழே தட்டச்சு செய்யவும்.",
    speechUnavailable: "இந்தச் சாதனத்தில் தமிழ் குரல் இல்லை. இப்போது பதில்கள் ஆங்கிலத்தில் பேசப்படும். தமிழ் பேச்சுக் குரலை நிறுவினால் தமிழில் கேட்கலாம்.",
    speechPlaybackError: "குரல் பதிலை இயக்க முடியவில்லை. சாதன ஒலியளவையும் பேச்சுக் குரல்களையும் சரிபார்க்கவும்.",
    notFound: "அந்த எண்ணுக்கு மாதிரி மின் கட்டணம் இல்லை. சரிபார்த்து மீண்டும் சொல்லுங்கள்.",
    billIntro: (bill) => `உங்கள் மின்சாரக் கட்டணம் ${bill.amount} ரூபாய். கடைசி நாள் ${new Intl.DateTimeFormat("ta-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. இப்போது பணம் செலுத்த விரும்புகிறீர்களா?`,
    paidBillIntro: (bill) => `உங்கள் மின்சாரக் கட்டணம் ${bill.amount} ரூபாய். கடைசி நாள் ${new Intl.DateTimeFormat("ta-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. இந்தக் கட்டணம் ஏற்கனவே செலுத்தப்பட்டது. மீண்டும் செலுத்த வேண்டாம்.`,
    alreadyPaid: "இந்தக் கட்டணம் ஏற்கனவே செலுத்தப்பட்டது. மீண்டும் செலுத்த வேண்டாம்.",
    confirm: "நான் சரியாகப் புரிந்துகொண்டேனா? உங்கள் மின் கட்டணத்தைப் பார்க்க உதவுகிறேன்.",
    confirmPay: "இந்த மாதிரி கட்டணத்தை உறுதிப்படுத்த ஆம் அல்லது ரத்து செய்ய இல்லை என்று சொல்லுங்கள்.",
    declined: "சரி. கட்டணம் ரத்து செய்யப்பட்டது. உங்கள் மின் கட்டணத்தில் மாற்றம் இல்லை.",
    processing: "மாதிரி கட்டணம் செயலாக்கப்படுகிறது. காத்திருக்கவும்.",
    success: (id) => `பணம் செலுத்தப்பட்டது. பரிவர்த்தனை எண் ${id}. பாரத்சாதியைப் பயன்படுத்தியதற்கு நன்றி! இது மாதிரி மட்டுமே; பணம் எதுவும் எடுக்கப்படவில்லை.`,
    error: "மாதிரி கட்டணத்தை முடிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    needNumber: "முதலில் உங்கள் 10 இலக்க நுகர்வோர் எண்ணைச் சொல்லுங்கள்.",
    yesNo: "உறுதிப்படுத்த ஆம் அல்லது ரத்து செய்ய இல்லை என்று சொல்லுங்கள்.",
    connection: "மாதிரி சேவை இணையத்தில் இல்லை. இந்தச் சாதனத்தில் கட்டணத்தைப் பார்க்கவும் சோதனை செய்யவும் முடியும்.",
    micDenied: "ஒலிவாங்கி கிடைக்கவில்லை. தட்டச்சு செய்யவும் அல்லது எண் பலகையைப் பயன்படுத்தவும்.",
    intentYes: "சரி. உங்கள் 10 இலக்க மின்சார நுகர்வோர் எண்ணைச் சொல்லுங்கள்.",
    intentNo: "சரி. மின் கட்டண உதவி தேவைப்பட்டால் சொல்லுங்கள்."
  },
  "kn-IN": {
    welcome: "ನಮಸ್ಕಾರ! ಭಾರತ್‌ಸಾಥಿಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್ ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಪಾವತಿಯನ್ನು ಅನುಕರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    askNumber: "ಸರಿ! ನಿಮ್ಮ 10 ಅಂಕಿಗಳ ವಿದ್ಯುತ್ ಗ್ರಾಹಕ ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ.",
    invalidNumber: "ಆ ಗ್ರಾಹಕ ಸಂಖ್ಯೆ ಸಿಗಲಿಲ್ಲ. 10 ಅಂಕಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಹೇಳಿ.",
    unclear: "ನಿಮ್ಮ ಮಾತು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಆನ್ ಇದೆಯೇ ನೋಡಿ, ಮೈಕ್ ಒತ್ತಿದ ನಂತರ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
    voiceNetwork: "ಮಾತು ಗುರುತಿಸುವ ಸೇವೆಗೆ ಸಂಪರ್ಕಿಸಲಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
    speechUnavailable: "ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ಈಗ ಉತ್ತರಗಳನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಬಹುದು. ಕನ್ನಡ ಧ್ವನಿ ಸ್ಥಾಪಿಸಿದರೆ ಕನ್ನಡದಲ್ಲಿ ಕೇಳಬಹುದು.",
    speechPlaybackError: "ಧ್ವನಿ ಉತ್ತರವನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಾಧನದ ಧ್ವನಿ ಮತ್ತು ಮಾತಿನ ಧ್ವನಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    notFound: "ಆ ಸಂಖ್ಯೆಗೆ ಡೆಮೋ ಬಿಲ್ ಸಿಗಲಿಲ್ಲ. ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಹೇಳಿ.",
    billIntro: (bill) => `ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್ ${bill.amount} ರೂಪಾಯಿ. ಕೊನೆಯ ದಿನ ${new Intl.DateTimeFormat("kn-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. ಈಗ ಪಾವತಿಸಲು ಬಯಸುವಿರಾ?`,
    paidBillIntro: (bill) => `ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್ ${bill.amount} ರೂಪಾಯಿ. ಕೊನೆಯ ದಿನ ${new Intl.DateTimeFormat("kn-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${bill.dueDate}T00:00:00`))}. ಈ ಬಿಲ್ ಈಗಾಗಲೇ ಪಾವತಿಯಾಗಿದೆ. ಮತ್ತೆ ಪಾವತಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.`,
    alreadyPaid: "ಈ ಬಿಲ್ ಈಗಾಗಲೇ ಪಾವತಿಯಾಗಿದೆ. ಮತ್ತೆ ಪಾವತಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.",
    confirm: "ನಾನು ಸರಿಯಾಗಿ ಅರ್ಥಮಾಡಿಕೊಂಡೆನೇ? ನಿಮ್ಮ ವಿದ್ಯುತ್ ಬಿಲ್ ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    confirmPay: "ಈ ಡೆಮೋ ಪಾವತಿಯನ್ನು ಖಚಿತಪಡಿಸಲು ಹೌದು ಅಥವಾ ರದ್ದುಗೊಳಿಸಲು ಬೇಡ ಎಂದು ಹೇಳಿ.",
    declined: "ಸರಿ. ಪಾವತಿಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಬಿಲ್ ಬದಲಾಗಿಲ್ಲ.",
    processing: "ಡೆಮೋ ಪಾವತಿ ನಡೆಯುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ.",
    success: (id) => `ನಿಮ್ಮ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ. ವಹಿವಾಟು ಸಂಖ್ಯೆ ${id}. ಭಾರತ್‌ಸಾಥಿ ಬಳಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು! ಇದು ಕೇವಲ ಅನುಕರಣೆ; ಹಣ ಕಡಿತವಾಗಿಲ್ಲ.`,
    error: "ಡೆಮೋ ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    needNumber: "ಮೊದಲು ನಿಮ್ಮ 10 ಅಂಕಿಗಳ ಗ್ರಾಹಕ ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ.",
    yesNo: "ಖಚಿತಪಡಿಸಲು ಹೌದು ಅಥವಾ ರದ್ದುಗೊಳಿಸಲು ಬೇಡ ಎಂದು ಹೇಳಿ.",
    connection: "ಡೆಮೋ ಸೇವೆ ಸಂಪರ್ಕದಲ್ಲಿಲ್ಲ. ಈ ಸಾಧನದಲ್ಲಿ ಬಿಲ್ ಮತ್ತು ಪಾವತಿ ಅನುಕರಣೆ ಇನ್ನೂ ಕೆಲಸ ಮಾಡಬಹುದು.",
    micDenied: "ಮೈಕ್ರೊಫೋನ್ ಲಭ್ಯವಿಲ್ಲ. ಬದಲಾಗಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಸಂಖ್ಯೆ ಪ್ಯಾಡ್ ಬಳಸಿ.",
    intentYes: "ಸರಿ. ನಿಮ್ಮ 10 ಅಂಕಿಗಳ ವಿದ್ಯುತ್ ಗ್ರಾಹಕ ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ.",
    intentNo: "ಸರಿ. ವಿದ್ಯುತ್ ಬಿಲ್ ಸಹಾಯ ಬೇಕಾದಾಗ ತಿಳಿಸಿ."
  }
};

const digitWords = {
  zero: "0", oh: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9",
  "शून्य": "0", "एक": "1", "दो": "2", "तीन": "3", "चार": "4", "पांच": "5", "पाँच": "5", "छह": "6", "सात": "7", "आठ": "8", "नौ": "9",
  "సున్నా": "0", "ఒకటి": "1", "రెండు": "2", "మూడు": "3", "నాలుగు": "4", "ఐదు": "5", "ఆరు": "6", "ఏడు": "7", "ఎనిమిది": "8", "తొమ్మిది": "9"
};

export function normalizeDigits(value) {
  const mapped = Array.from(value, (character) => {
    const code = character.codePointAt(0);
    if (code >= 0x0660 && code <= 0x0669) return String(code - 0x0660);
    if (code >= 0x06f0 && code <= 0x06f9) return String(code - 0x06f0);
    if (code >= 0x0966 && code <= 0x096f) return String(code - 0x0966);
    if (code >= 0x0c66 && code <= 0x0c6f) return String(code - 0x0c66);
    if (code >= 0x0be6 && code <= 0x0bef) return String(code - 0x0be6);
    if (code >= 0x0ce6 && code <= 0x0cef) return String(code - 0x0ce6);
    return character;
  }).join("");
  const digitSequence = mapped.replace(/\D/g, "");
  if (digitSequence.length === 10) return digitSequence;

  const words = mapped.toLocaleLowerCase().match(/[\p{L}]+/gu) || [];
  const spokenDigits = words.map((word) => digitWords[word]).filter(Boolean).join("");
  return spokenDigits.length === 10 ? spokenDigits : digitSequence;
}

export function isElectricityIntent(text) {
  return /(electric|current|bill|payment|power|విద్యుత్|కరెంట్|బిల్లు|बिजली|बिल|மின்சார|கரண்ட்|பில்|ವಿದ್ಯುತ್|ಬಿಲ್)/iu.test(text);
}

export function isYes(text) {
  return /(^|\s)(yes|yeah|yep|sure|proceed|pay|అవును|అవున|సరే|చెల్లించు|हाँ|हां|जी|ठीक|చెల్లించండి|ஆமாம்|ஆம்|சரி|ಹೌದು|ಸರಿ)(\s|$|[,.!?।])/iu.test(text);
}

export function isNo(text) {
  return /(^|\s)(no|nope|cancel|stop|వద్దు|కాదు|క్యాన్సిల్|नहीं|नही|मत|రద్దు|வேண்டாம்|இல்லை|ரத்து|ಬೇಡ|ಇಲ್ಲ|ರದ್ದು)(\s|$|[,.!?।])/iu.test(text);
}
