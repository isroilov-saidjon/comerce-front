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

## Kod tuzilishi

```
app/
  (auth)/login/  dashboard/  products/new/  products/[id]/generate/
  products/[id]/publish/  publish-jobs/  admin/permissions/  profile/
components/
  forms/ generation/ publish/ admin/
lib/
  api-client.ts   # yagona backend chaqiruv qatlami
  schemas/        # zod validatsiya (backend DTO bilan mos)
```

## Test

```bash
bun run lint
bun run test        # component/unit testlar
bun run build        # type-check + build tekshiruvi
```

Har bir yangi sahifa/komponent uchun asosiy holatlar (loading/success/error) qo'lda yoki
avtomatik test bilan tekshirilgan bo'lishi kerak.

## Qat'iy qoidalar (agent har doim rioya qiladi)

1. **Faqat `lib/api-client.ts` orqali**: hech qanday komponent to'g'ridan-to'g'ri boshqa
   manzilga (Gemini, Uzum) `fetch` qilmaydi — faqat backend'ga.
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
