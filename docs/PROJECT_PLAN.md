# SocialOps Agent — Tam Layihə Planı
**All Things Agentic Hackathon | Taskmaster Track**
**Müəllif:** Nurlan Məmmədli | **Devpost:** nurlancoder | **Layihə ID:** project-95556fd4-1e16-448f-9d4

---

## 1. LAYİHƏ İCMALI

### 1.1 Problem
Kiçik biznes sahibləri (o cümlədən sənin SAYN Aksesuar biznesin) Instagram DM-lərinə əl ilə cavab verir: sifariş təsdiqi, ödəniş linki göndərmə, kuryer məlumatı toplama — bu proses gündə saatlarla vaxt aparır və insan xətalarına açıqdır.

### 1.2 Həll
**SocialOps Agent** — Instagram business hesabının DM-lərini arxa fonda (background) izləyən, müştəri niyyətini Gemini ilə təhlil edən, çoxaddımlı iş axınını (order extraction → payment link → courier registration → owner notification) insan müdaxiləsi olmadan tamamlayan avtonom agent.

### 1.3 Niyə "Taskmaster" track-ə uyğundur
- ✅ Real, şəxsi problem (BYOF — Bring Your Own Friction mandatı)
- ✅ Sadəcə mətn yazan chatbot deyil — **hərəkət edən** agent (state dəyişikliyi, xarici sistemlərə inteqrasiya)
- ✅ Çoxaddımlı workflow, insan nəzarəti olmadan tamamlanır

---

## 2. TEXNOLOJİ STACK (Məcburi tələblərə uyğun)

| Komponent | Texnologiya | Səbəb |
|---|---|---|
| Agent Framework | **Google ADK for TypeScript** (`@google/adk`) | Sənin Node.js/TS təcrübənə uyğun, rəsmi Google paketi |
| LLM | **Gemini 3.5 Flash** (Gemini API) | Məcburi tələb, sürətli və ucuz |
| Backend | **Node.js + Express** | Sənin mövcud təcrübən |
| Infrastruktur | **Cloud Run** | Məcburi tələb, serverless, avtomatik scale |
| State/Data | **Firestore** | Konversasiya state-i saxlamaq üçün (NoSQL, sadə inteqrasiya) |
| Frontend | **Next.js + Tailwind** | Sənin əsas gücün — demo dashboard üçün |
| Deployment | **Docker + Cloud Build** | Cloud Run-a avtomatik deploy |

---

## 3. ARXİTEKTURA (Yüksək səviyyəli axın)

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  Instagram DM    │─────▶│   Webhook/Poller  │─────▶│   Intent Agent   │
│  (Business API   │      │   (Express route)  │      │   (Gemini 3.5)   │
│   yoxsa Mock)     │      └──────────────────┘      └────────┬─────────┘
└──────────────────┘                                            │
                                                                  ▼
┌──────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  Owner Dashboard  │◀─────│  Notification      │◀─────│  Workflow Agent  │
│  (Next.js UI)     │      │  Service (Email/    │      │  (ADK orchestr.) │
└──────────────────┘      │  Slack webhook)     │      └────────┬─────────┘
                            └──────────────────┘                │
                                                                  ▼
                                                    ┌─────────────────────┐
                                                    │  Order Extraction +   │
                                                    │  Firestore State Save │
                                                    └─────────────────────┘
```

**Data flow izahı:**
1. Instagram DM daxil olur (real API rate-limit/approval çətin olduğu üçün MVP-də **mock webhook** istifadə olunacaq — real Instagram inteqrasiyası "stretch goal")
2. Gemini niyyəti təhlil edir: `order | question | complaint | spam`
3. Əgər `order` → Workflow Agent aktivləşir: məlumat çıxarır (məhsul, say, ünvan) → Firestore-a yazır → sahibkara bildiriş göndərir
4. Dashboard real-vaxtda vəziyyəti göstərir

---

## 4. FAZALAR (14–31 Avqust 2026)

### 🔹 FAZA 0 — Hazırlıq (TAMAMLANDI ✅)
- [x] Devpost qeydiyyatı, hackathon-a qoşulma
- [x] Google Cloud hesabı, büdcə xəbərdarlığı ($30 limit)
- [x] Gemini API açarı
- [x] GEAR qeydiyyatı
- [x] $150 kredit forması göndərildi
- [x] Komanda axtarışı başladıldı

### 🔹 FAZA 1 — Backend Core (14–17 Avqust, 4 gün)
**Məqsəd:** İşlək Express server + Gemini inteqrasiyası

| Tapşırıq | Təxmini vaxt |
|---|---|
| Layihə strukturu, `package.json`, `.env` | 30 dəq |
| Express server skeleton + health check endpoint | 1 saat |
| Gemini API servisi (intent classification funksiyası) | 2-3 saat |
| Lokal test (Postman/curl ilə) | 1 saat |
| Firestore quraşdırma və ilkin schema | 2 saat |

**Çıxış:** `POST /api/analyze` endpoint-i DM mətnini alır, Gemini ilə niyyəti təyin edir, JSON qaytarır.

### 🔹 FAZA 2 — ADK Agent Orkestrasiyası (17–20 Avqust, 3 gün)
**Məqsəd:** Google ADK ilə çoxaddımlı agent workflow-u

| Tapşırıq | Təxmini vaxt |
|---|---|
| `@google/adk` paketini quraşdırmaq, öyrənmək | 2 saat |
| Intent Agent (LlmAgent) yaratmaq | 2 saat |
| Order Extraction Tool (function calling) | 3 saat |
| Workflow orchestration (agent → tool → agent zənciri) | 3 saat |
| Notification service (email/webhook) | 2 saat |

**Çıxış:** Tam workflow — DM mətni daxil edəndə sifariş avtomatik çıxarılır, Firestore-a yazılır, bildiriş gedir.

### 🔹 FAZA 3 — Frontend Dashboard (20–24 Avqust, 4 gün)
**Məqsəd:** Sahibkarın gördüyü UI (sənin güclü tərəfin)

| Tapşırıq | Təxmini vaxt |
|---|---|
| Next.js layihə setup, Tailwind konfiqurasiyası | 1 saat |
| Dashboard layout (sifarişlər siyahısı, statuslar) | 4 saat |
| Real-time Firestore listener (canlı yenilənmə) | 3 saat |
| Mock DM simulyator UI (demo üçün — "DM göndər" düyməsi) | 3 saat |
| Responsive dizayn, dark theme (sənin brend stilinə uyğun) | 3 saat |

**Çıxış:** Tam işlək dashboard, canlı demo edilə bilən.

### 🔹 FAZA 4 — Cloud Run Deployment (24–26 Avqust, 2 gün)
**Məqsəd:** Backend-i production-a çıxarmaq

| Tapşırıq | Təxmini vaxt |
|---|---|
| Dockerfile yazmaq | 1 saat |
| Cloud Build konfiqurasiyası | 1 saat |
| `gcloud run deploy` ilə ilk deployment | 2 saat |
| Environment variables (Secret Manager) | 1 saat |
| End-to-end test (deployed versiyada) | 2 saat |

**Çıxış:** Canlı Cloud Run URL-i, tam işlək sistem.

### 🔹 FAZA 5 — Sənədləşdirmə + Arxitektura Diaqramı (26–28 Avqust, 2 gün)
| Tapşırıq | Təxmini vaxt |
|---|---|
| README.md (setup, run, architecture) | 2 saat |
| Arxitektura diaqramı (vizual, draw.io/Excalidraw) | 2 saat |
| Kod comments və clean-up | 2 saat |

### 🔹 FAZA 6 — Demo Video (28–30 Avqust, 2 gün)
| Tapşırıq | Təxmini vaxt |
|---|---|
| Script yazmaq (problem → demo → arxitektura) | 1 saat |
| Screen recording (Loom) | 2 saat |
| Edit, 4 dəqiqəyə sığdırmaq | 2 saat |
| Google Cloud Console-da işlədiyini göstərmək (Cloud Run dashboard) | daxil edilib |

### 🔹 FAZA 7 — Submission (30–31 Avqust)
- [ ] GitHub repo public et
- [ ] Devpost-da submission formu doldur
- [ ] Bütün linkləri yoxla (broken link olmasın!)
- [ ] Bonus: LinkedIn/X-də paylaş (`#AllThingsAgenticHackathon`)

---

## 5. JUDGING CRITERIA-YA UYĞUNLAŞDIRMA

| Meyar | Çəki | Bizim strategiyamız |
|---|---|---|
| Innovation & Operational Utility | 40% | Real BYOF problemi, tam avtonom hərəkət (sadəcə chat yox) |
| Architectural Discipline | 30% | Təmiz agent/tool separation, Firestore state idarəetməsi, error handling |
| Demo & Production Readiness | 30% | Canlı Cloud Run demo, aydın README, unedited video |

---

## 6. RİSK İDARƏETMƏSİ

| Risk | Ehtimal | Təsir | Tədbir |
|---|---|---|---|
| Instagram Business API təsdiqi gecikər | Yüksək | Orta | Mock webhook ilə MVP qur, real API "stretch goal" olsun |
| Solo işləmə vaxt çatışmazlığı | Orta | Yüksək | Scope-u minimal saxla, "core flow" əvvəl bitsin |
| Google Cloud kreditləri gecikər | Aşağı | Aşağı | Artıq $300 pulsuz trial var, $150 gözləməyə ehtiyac yoxdur |
| Cloud Run deployment problemləri | Orta | Orta | Faza 4-ü tez başlat, buffer vaxt saxla |
| Komanda tapılmasa | Orta | Aşağı | Solo plan onsuz da hazırdır (Individual/Hobbyist kateqoriyası) |

---

## 7. MVP vs STRETCH GOALS

**MVP (mütləq olmalıdır):**
- Mock DM → Gemini intent analizi → Firestore-a yazma → Dashboard-da görünmə

**Stretch Goals (vaxt qalarsa):**
- Real Instagram Graph API inteqrasiyası
- Ödəniş linki avtomatik generasiyası (Stripe/ePoint mock)
- Çoxdilli dəstək (AZ/EN/RU — sənin i18n təcrübən)
- Slack bildirişi əlavə etmək

---

*Sənəd yaradılıb: 14 Avqust 2026*
