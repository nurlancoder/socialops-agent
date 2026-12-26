# SocialOps Agent

All Things Agentic Hackathon — Taskmaster Track

**Canlı demo:** https://socialops-agent-three.vercel.app (backend-siz demo rejimi, bax: `frontend/README.md`)

## Qovluq strukturu

```
socialops-agent/
├── backend/        Express + Gemini + Firestore agent backend
│   └── README.md   Ətraflı setup, arxitektura, API sənədləşdirməsi
├── frontend/        Next.js dashboard (agent-in hərəkətlərini canlı göstərir)
└── docs/
    └── PROJECT_PLAN.md   Tam 7 fazalı strateji plan, timeline, risk idarəetməsi
```

## Sürətli başlanğıc

**1. Backend:**
```bash
cd backend
npm install
copy .env.example .env    # sonra GEMINI_API_KEY-i doldur
npm run dev                # http://localhost:8080
```

**2. Frontend (yeni terminalda):**
```bash
cd frontend
npm install
copy .env.local.example .env.local
npm run dev                # http://localhost:3000
```

Ətraflı təlimat üçün `backend/README.md` və `docs/PROJECT_PLAN.md` fayllarına bax.
