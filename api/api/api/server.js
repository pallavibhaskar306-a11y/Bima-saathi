app.listen(PORT, '0.0.0.0', () => console.log('Server running on port ' + PORT));const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'web')));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Demo policy data (sample values)
app.get('/api/policy', (req, res) => {
  res.json({
    cover: 500000,
    hospitalization: true,
    preExistingWaitYears: 3,
    cashlessAtNetworkHospitals: true,
    helpline: '18001234567'
  });
});

const CHECKLIST = {
  en: [
    'Policy copy and photo ID',
    'Hospital discharge summary',
    'Original hospital bills and receipts',
    'Doctor prescriptions and test reports',
    'Filled and signed claim form',
    'Cancelled cheque or bank account details'
  ],
  hi: [
    'पॉलिसी की प्रति और पहचान पत्र',
    'अस्पताल का डिस्चार्ज सारांश',
    'अस्पताल के मूल बिल और रसीदें',
    'डॉक्टर की पर्ची और जाँच रिपोर्ट',
    'भरा हुआ और हस्ताक्षरित क्लेम फॉर्म',
    'रद्द किया हुआ चेक या बैंक खाते का विवरण'
  ],
  te: [
    'పాలసీ కాపీ మరియు గుర్తింపు కార్డు',
    'ఆసుపత్రి డిశ్చార్జ్ సారాంశం',
    'ఆసుపత్రి అసలు బిల్లులు మరియు రసీదులు',
    'డాక్టర్ ప్రిస్క్రిప్షన్ మరియు పరీక్ష నివేదికలు',
    'నింపి సంతకం చేసిన క్లెయిమ్ ఫారం',
    'రద్దు చేసిన చెక్కు లేదా బ్యాంకు ఖాతా వివరాలు'
  ],
  ta: [
    'பாலிசி நகல் மற்றும் அடையாள அட்டை',
    'மருத்துவமனை டிஸ்சார்ஜ் சுருக்கம்',
    'மருத்துவமனை அசல் பில்கள் மற்றும் ரசீதுகள்',
    'மருத்துவர் பரிந்துரைச் சீட்டு மற்றும் பரிசோதனை அறிக்கைகள்',
    'பூர்த்தி செய்து கையொப்பமிட்ட க்ளெய்ம் படிவம்',
    'ரத்து செய்யப்பட்ட காசோலை அல்லது வங்கிக் கணக்கு விவரங்கள்'
  ]
};

app.get('/api/checklist/:lang', (req, res) => {
  res.json(CHECKLIST[req.params.lang] || CHECKLIST.en);
});

app.listen(PORT, '0.0.0.0', () => console.log('Server running on port ' + PORT));
