app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

const policy = {
  cover: 500000,
  hospitalization: true,
  preExistingWaitYears: 2,
  cashlessAtNetworkHospitals: true,
  helpline: "18001234567"
};

const checklist = {
  en: ["Hospital bills", "Discharge summary", "Doctor's prescription", "Photo ID", "Policy card", "Cancelled cheque"],
  hi: ["अस्पताल का बिल", "डिस्चार्ज सारांश", "डॉक्टर की पर्ची", "फोटो पहचान पत्र", "पॉलिसी कार्ड", "रद्द किया हुआ चेक"],
  te: ["ఆసుపత్రి బిల్లులు", "డిశ్చార్జ్ సారాంశం", "డాక్టర్ ప్రిస్క్రిప్షన్", "ఫోటో ఐడీ", "పాలసీ కార్డ్", "రద్దు చేసిన చెక్"],
  ta: ["மருத்துவமனை பில்கள்", "டிஸ்சார்ஜ் சுருக்கம்", "மருத்துவர் பரிந்துரைச் சீட்டு", "புகைப்பட அடையாள அட்டை", "பாலிசி அட்டை", "ரத்து செய்யப்பட்ட காசோலை"]
};

const nextSteps = {
  en: ["Call the helpline 18001234567", "Inform the insurer within 24 hours of admission", "Choose a network hospital for cashless treatment", "Collect your documents and submit the claim"],
  hi: ["हेल्पलाइन 18001234567 पर कॉल करें", "भर्ती होने के 24 घंटे में बीमा कंपनी को बताएं", "कैशलेस के लिए नेटवर्क अस्पताल चुनें", "दस्तावेज़ इकट्ठा करके क्लेम जमा करें"],
  te: ["హెల్ప్‌లైన్ 18001234567 కు కాల్ చేయండి", "ఆసుపత్రిలో చేరిన 24 గంటల్లో బీమా సంస్థకు తెలియజేయండి", "క్యాష్‌లెస్ కోసం నెట్‌వర్క్ ఆసుపత్రిని ఎంచుకోండి", "పత్రాలను సిద్ధం చేసి క్లెయిమ్ సమర్పించండి"],
  ta: ["உதவி எண் 18001234567 ஐ அழைக்கவும்", "அனுமதிக்கப்பட்ட 24 மணி நேரத்தில் காப்பீட்டு நிறுவனத்திற்குத் தெரிவிக்கவும்", "பணமில்லா சிகிச்சைக்கு நெட்வொர்க் மருத்துவமனையைத் தேர்ந்தெடுக்கவும்", "ஆவணங்களைச் சேகரித்து க்ளெய்மைச் சமர்ப்பிக்கவும்"]
};

app.get("/api/policy", (_req, res) => res.json(policy));
app.get("/api/checklist/:lang", (req, res) =>
  res.json(checklist[req.params.lang] || checklist.en)
);
app.get("/api/nextsteps/:lang", (req, res) =>
  res.json(nextSteps[req.params.lang] || nextSteps.en)
);

app.listen(4000, () => console.log("API on 4000"));