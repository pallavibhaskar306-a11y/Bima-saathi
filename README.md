# Bima Saathi

A voice-first helper for first-time health insurance policyholders and senior citizens in India. Ask in English, Hindi, Telugu or Tamil, and get a spoken and written answer about your claim documents, your cover, or your insurer's helpline.

## Run it

Requires Docker with Compose.

    docker compose up --build

Open http://localhost:8080

No environment variables or API keys are needed.

## How it works

- **web** (nginx, port 8080): single-page frontend in `api/web/`. Uses the browser's built-in speech recognition to hear the question and speech synthesis to read the answer aloud.
- **api** (Node + Express, port 4000): serves policy details and a claim-document checklist in four languages. nginx proxies `/api/` to it.

| Endpoint | Returns |
|---|---|
| `GET /api/policy` | Cover amount, hospitalization, waiting period, cashless status, helpline |
| `GET /api/checklist/:lang` | Claim documents in `en`, `hi`, `te` or `ta` |

## Try it

1. Pick a language.
2. Tap the mic and say something like "which documents do I need for a claim", "what is my cover" or "helpline number". The buttons below the mic do the same without voice.

## Current limitations

- Voice recognition depends on the browser (best in Chrome on Android or desktop).
- Intent detection is keyword matching, not an AI model.
- Policy data and the helpline number are demo values.

## Roadmap

- Dictate-to-form claim filing in regional languages
- Real insurer and hospital-network integrations
- A speech and language model for open-ended questions

## Structure

    docker-compose.yml
    api/
      Dockerfile
      server.js
      package.json
      web/
        Dockerfile
        nginx.conf
        index.html
