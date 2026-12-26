# SocialOps Agent

**All Things Agentic Hackathon — Taskmaster Track**

An autonomous agent that intercepts Instagram business DMs, classifies customer intent using Gemini, and completes a multi-step order-processing workflow — extracting order details, persisting state, and notifying the business owner — without human intervention.

## Problem

Small business owners (e.g., social-media accessory sellers) manually read every Instagram DM, decide what it means, note down order details, and remember to follow up. This doesn't scale and is error-prone.

## What the agent does (not just chat)

1. Receives a customer message (via a mock webhook endpoint for this MVP)
2. **Classifies intent** with Gemini 3.5 Flash: `order | question | complaint | spam`
3. If it's an order: **extracts structured data** (product, quantity), **writes it to Firestore**, and **triggers an owner notification** — all autonomously
4. If it's a complaint: routes to a high-priority alert path
5. If the model's answer fails validation: stores the message as `needs_review` and tells the owner, instead of acting on it
6. Returns a suggested reply the business can send back

This is the "Bring Your Own Friction" problem solved: a real, personal workflow (running my own small Instagram business) automated end-to-end.

## Architecture

```
Instagram DM (mock webhook)
        │
        ▼
Express API (/api/agent/process-message)
        │
        ▼
Gemini 3.5 Flash — intent classification + structured extraction
        │
        ├── intent = "order"  ──▶ Firestore (save order) ──▶ Notification service
        ├── intent = "complaint" ──▶ Priority notification
        └── intent = "question"/"spam" ──▶ suggested reply only
        │
        ▼
Dashboard (Next.js) — reads from Firestore, shows live order state
```

Deployed on **Cloud Run**, using the **Gemini API**, with **Firestore** for persistent state — satisfying the hackathon's mandatory tech requirements (Gemini model + Google Cloud infra).

## Tech Stack

- **Backend:** Node.js, Express
- **AI:** Gemini 3.5 Flash (`@google/generative-ai`)
- **State:** Firestore
- **Infra:** Cloud Run, Docker
- **Frontend (dashboard):** Next.js, Tailwind CSS

## Project Structure

```
backend/
├── src/
│   ├── server.js              # Express app entrypoint
│   ├── routes/
│   │   └── agentRoutes.js     # API endpoints
│   ├── agents/
│   │   └── workflowEngine.js  # Multi-step orchestration logic
│   └── services/
│       ├── geminiService.js       # Intent classification
│       ├── intentSchema.js        # Validation of the model's answer
│       ├── firestoreService.js    # Persistence layer
│       └── notificationService.js # Owner alerts
├── test/                      # Unit tests (no network, no API key)
├── Dockerfile
├── package.json
├── .env.example
└── test-requests.sh           # Manual smoke test script
```

## Setup & Run Locally

### Prerequisites
- Node.js 20+
- A Google Cloud project with Firestore enabled
- A Gemini API key ([aistudio.google.com/apikey](https://aistudio.google.com/apikey))
- `gcloud` CLI authenticated (`gcloud auth application-default login`)

### Steps

```bash
cd backend
npm install
cp .env.example .env
# edit .env and fill in GEMINI_API_KEY and GOOGLE_CLOUD_PROJECT
npm run dev
```

Server starts on `http://localhost:8080`. Test it:

```bash
bash test-requests.sh
```

Run the unit tests (no API key or network needed):

```bash
npm test
```

## Deploy to Cloud Run

```bash
cd backend
gcloud run deploy socialops-agent \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=<your-key>,GOOGLE_CLOUD_PROJECT=<your-project-id>
```

Cloud Run will build the container from the `Dockerfile`, push it, and give you a public HTTPS URL.

## API Reference

### `POST /api/agent/process-message`
Runs the full agent workflow on an incoming message.

**Request:**
```json
{
  "customerId": "user_123",
  "text": "Salam, 2 ədəd qulaqcıq istəyirəm",
  "platform": "instagram"
}
```

**Response:**
```json
{
  "intent": "order",
  "confidence": 0.92,
  "suggestedReply": "Salam! Sifarişiniz qeydə alındı...",
  "orderId": "abc123",
  "notificationSent": true,
  "needsReview": false,
  "workflowLog": { "steps": [...] }
}
```

### `GET /api/agent/orders`
Returns all stored orders, newest first.

### `PATCH /api/agent/orders/:orderId/status`
Manually update an order's status from the dashboard.

## Findings & Learnings

- Structured JSON prompting (forcing Gemini to return only JSON) made downstream parsing reliable without needing a separate NLP layer.
- Separating "intent classification" from "workflow orchestration" into two distinct modules made the system much easier to reason about and test in isolation — a clear architectural discipline the judging criteria rewards.
- A mock webhook instead of the real Instagram Graph API let development stay focused on the agent logic itself, which is what the hackathon is judging — real API integration is listed as a stretch goal.

## What's Next (Stretch Goals)

- Real Instagram Graph API webhook integration
- Payment link auto-generation
- Multi-language support (AZ/EN/RU)
- Slack notification channel

---

Built for the **All Things Agentic Hackathon** by Nurlan Məmmədli.
