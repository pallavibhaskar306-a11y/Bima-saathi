const express = require("express");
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

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.get("/api/policy", (_req, res) => res.json(policy));
app.get("/api/checklist/:lang", (req, res) =>
  res.json(checklist[req.params.lang] || checklist.en)
);

app.listen(4000, "0.0.0.0", () => console.log("API on 4000"));