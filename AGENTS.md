# AGENTS.md — Comerce Frontend

Bu fayl AI kodlash agentlari (Claude Code, Codex, Cursor va h.k.) uchun yo'riqnoma.
Batafsil kontekst uchun: `CLAUDE.md`, `docs/prd/PRD-Frontend.md`, `docs/process/`.

## Loyiha haqida

Next.js (App Router) frontend — faqat taqdimot qatlami. Hech qanday biznes mantiq, DB
so'rovi yoki maxfiy kalit bu repo'da bo'lmaydi. Barcha ma'lumot backend repo'sidagi
(`comerce/backend`) NestJS REST API orqali olinadi.

## Setup

```bash
bun install
cp .env.example .env   # NEXT_PUBLIC_API_URL va h.k. — hech qanday maxfiy kalit YO'Q bu yerda
bun run dev
```

## Kod tuzilishi — Feature-Sliced Design (FSD)

```
app/                  # Next.js App Router + provider'lar (FSD "app" qatlami)
  _providers/         # StoreProvider, SessionProvider
  (auth)/login/       # ochiq sahifalar
  (app)/dashboard/    # AuthGuard + AppShell ichidagi sahifalar
views/                # FSD "pages" qatlami (nom band bo'lgani uchun `views`)
  login/  dashboard/
widgets/              # mustaqil UI bloklari
  app-shell/  sidebar/
features/             # foydalanuvchi harakatlari
  auth-otp-login/  auth-logout/  auth-guard/
entities/             # domen modellari
  session/  user/  generation/
shared/               # qayta ishlatiladigan baza
  api/                # baseApi (RTK Query) — yagona backend chaqiruv qatlami
  store/              # Redux store + tiplashtirilgan hook'lar
  config/  lib/  ui/
```

### UI qatlami — shadcn/ui

`shared/ui`da **kichik harfli** fayllar (`button.tsx`, `dialog.tsx`, ...) — shadcn/ui
registry komponentlari. Ular `bunx shadcn@latest add <nom>` bilan qo'shiladi va
`components.json` alias'lari orqali shu papkaga tushadi. Qo'lda tahrir qilinsa,
faylda nima o'zgargani izoh bilan belgilanadi (masalan `button.tsx`dagi `loading`
propi, `alert`/`badge`dagi qo'shimcha variantlar).

Qolgan fayllar — shu primitivlar ustidagi loyiha kompozitlari (`Field`, `Modal`,
`EmptyState`, `UserAvatar`). Hammasi `shared/ui/index.ts` orqali eksport qilinadi.

Ranglar **faqat semantik token'lar** orqali ishlatiladi (`bg-background`,
`text-muted-foreground`, `bg-primary`, `border-destructive`, `text-success` va h.k.).
Token'lar `app/globals.css`da light/dark uchun aniqlangan — komponentlarda
`slate-500`, `blue-600` kabi to'g'ridan-to'g'ri palitra klasslari yozilmaydi,
aks holda dark mode buziladi.

### Dizayn manbasi

Vizual til Claude Design'dagi **"Comerce UI-UX"** faylidan olingan
(`claude.ai/design/p/167fa31d-9366-477e-b30e-035db827af82`). Undan kelgan
qo'shimcha token'lar shadcn to'plamining ustiga qo'shilgan:

| Token | Vazifasi |
|---|---|
| `surface-2` | Dashboard va yon panel yuzasi |
| `elevated` | Kartalar va ko'tarilgan yuzalar (`Card` sukut foni) |
| `chip` | Chip/nishon foni |
| `border-strong` | Kartalar va inputlarning kuchli chegarasi |
| `border-accent` | Ajratilgan (featured) blok chegarasi |
| `icon-accent` | Ikonka va urg'u matni |
| `brand-accent` | Gradient juftligi (`bg-brand`) |
| `num-muted` | Yirik tartib raqamlari |
| `text-soft`, `on-accent` | Yumshoq matn va gradient ustidagi matn |

Shriftlar: **Sora** (`font-display` — `h1..h3`, kartalar sarlavhasi, raqamlar) va
**Manrope** (`font-sans` — asosiy matn). Asosiy CTA — `bg-brand` gradienti
(`Button` sukut varianti); tekis to'ldirish kerak bo'lsa `variant="solid"`.

Import yo'nalishi faqat pastga: `app → views → widgets → features → entities → shared`.
Yagona ataylab qilingan istisno — `shared/store/root-store.ts` (kompozitsiya ildizi,
slice'larni yig'adi); sababi faylning o'zida izohlangan.

Har bir slice `index.ts` (public API) orqali eksport qiladi — boshqa slice'ning
ichki fayliga to'g'ridan-to'g'ri murojaat qilinmaydi.

## Test

```bash
bun run lint
bun run test        # component/unit testlar
bun run build        # type-check + build tekshiruvi
```

Har bir yangi sahifa/komponent uchun asosiy holatlar (loading/success/error) qo'lda yoki
avtomatik test bilan tekshirilgan bo'lishi kerak.

## Qat'iy qoidalar (agent har doim rioya qiladi)

1. **Faqat `shared/api` orqali**: hech qanday komponent to'g'ridan-to'g'ri boshqa
   manzilga (Gemini, Uzum) `fetch` qilmaydi — faqat backend'ga. Yangi endpoint
   tegishli entity/feature ichida `baseApi.injectEndpoints(...)` bilan qo'shiladi.
2. **Maxfiy kalit yo'q**: `.env`da yoki kodda Uzum/AI API kaliti, backend'ning shifrlash
   siri kabi narsalar hech qachon bo'lmaydi. Agent bunday narsa qo'shishni so'ralsa,
   backend repo'siga yo'naltiradi.
3. **Ikki bosqichli tasdiq**: publish yoki narxga tegishli har qanday harakat UI'da kamida
   ikki bosqich (preview → aniq tasdiq) bilan amalga oshadi — bitta tugma bosish yetarli
   emas.
4. **Forma validatsiyasi**: backend DTO/kontraktiga mos zod sxemasi bilan; frontend
   validatsiyasi UX uchun, xavfsizlik uchun emas.
5. **Dizayn**: shablon ko'rinishidagi standart UI'dan qochish — loyihaning dizayn
   yo'riqnomasiga (agar repo'da mavjud bo'lsa `docs/` ichida) amal qilinadi.

## Commit / PR

- Branch: `feature/<sahifa-yoki-komponent>-<qisqa-tavsif>`
- PR tavsifida: qaysi PRD bo'limiga tegishli, qaysi backend endpoint(lar)ga bog'liq
- Backend API kontraktida o'zgarish bo'lsa, backend repo'sidagi PR/Swagger'ga havola beriladi

## Qo'shimcha kontekst

Rol-asosidagi batafsil yo'riqnomalar `.claude/skills/` papkasida (`frontend-engineer`,
`qa-engineer`, `pm`) — Claude Code ulardan avtomatik foydalanadi; boshqa agentlar ham shu
fayllarni o'qishi tavsiya etiladi.
