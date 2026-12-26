# SocialOps Agent — Dashboard

Next.js əsaslı operativ konsol. Backend agentinin real-vaxt qərarlarını izləmək üçün.

## Dizayn qərarları

- **Signature element — WorkflowTrail**: hər sifariş kartında agentin atdığı addımları (Niyyət təhlili → Firestore → Bildiriş) ikonlarla bağlı zolaq kimi göstərir. Bu, backend-in `workflowLog` sahəsini hərfi mənada vizuallaşdırır — judges-ə "sadəcə chat deyil, real çoxaddımlı hərəkət" olduğunu bir baxışda göstərir.
- **Rəng sistemi**: tünd operativ-konsol fonu (`#0E1013`) + `#FF6A1A` agent-hərəkət rəngi. Niyyət tipinə görə fərqli rənglər: sifariş (yaşıl), şikayət (qırmızı), sual (mavi).
- **Polling**: hər 8 saniyədə arxa fonda yenilənir (real-time hissi yaradır, WebSocket-ə ehtiyac olmadan sadə saxlanılıb).

## Quraşdırma

```bash
npm install
copy .env.local.example .env.local
npm run dev
```

`http://localhost:3000` — backend `http://localhost:8080`-də işləməlidir (əvvəlcə `../backend` qovluğunda `npm run dev`).

## Demo rejimi

`NEXT_PUBLIC_API_URL` verilməyəndə dashboard backend-siz işləyir: niyyəti `lib/demoAgent.mjs`-dəki sadə qaydalar müəyyən edir (Gemini yox), mesajlar `localStorage`-da qalır. Canlı demo bu rejimdədir. Testlər: `npm test`.

## Struktur

```
app/
├── layout.js       Root layout, metadata
├── page.js         Əsas dashboard (state, filtrlər, fetch)
└── globals.css     Tailwind + font importları

components/
├── DmSimulator.js  DM test/demo interfeysi
├── StatsBar.js     4 statistik göstərici
├── OrderCard.js    Hər mesaj/sifariş kartı
├── WorkflowTrail.js Signature element - addım zolağı
└── EmptyState.js   Boş vəziyyət

lib/
└── formatTime.js   Nisbi vaxt formatlaması (“3 dəqiqə əvvəl”)
```
