# Comerce — Frontend (Next.js)

Bu repo — Comerce loyihasining frontend qismi (mustaqil repo). Backend alohida repo'da
(`comerce/backend`) joylashgan; ikkalasi REST API kontrakti orqali bog'lanadi.

## Asosiy hujjatlar
- Talablar (PRD): `docs/prd/PRD-Frontend.md`
- Jamoa ish oqimi / rollar / handoff protokoli: `docs/process/Orchestration.md`

## Rol skill'lari (`.claude/skills/`)
- `frontend-engineer` — Next.js UI, komponent, backend integratsiya ishlari uchun
- `qa-engineer` — test reja, xavfsizlik invariantlarini tekshirish, sign-off
- `pm` — backlog, ustuvorlik, release qarori

## Majburiy invariant
Frontend hech qanday biznes mantiq, DB so'rovi yoki maxfiy kalit (Uzum token, AI kalitlari)
saqlamaydi/ishlatmaydi — bularning barchasi backend repo'sida. Yakuniy/qaytarib bo'lmaydigan
harakatlar (publish, narx tasdiqlash) uchun UI har doim ikki bosqichli tasdiq ko'rsatadi.

## Arxitektura
Kod Feature-Sliced Design bo'yicha tashkil qilingan (`app → views → widgets → features →
entities → shared`). Batafsil: `AGENTS.md`, "Kod tuzilishi" bo'limi.
Holat boshqaruvi — Redux Toolkit; barcha backend so'rovlari `shared/api`dagi RTK Query
`baseApi` orqali (401 → refresh → qayta urinish shu qatlamda avtomatik).

## UI
Komponentlar bazasi — **shadcn/ui** (`shared/ui`, `components.json`). Ranglar faqat
semantik token'lar orqali (`bg-primary`, `text-muted-foreground`, ...); palitra
`app/globals.css`da light/dark uchun aniqlangan, mavzu `next-themes` bilan boshqariladi.
Batafsil: `AGENTS.md`, "UI qatlami" bo'limi.

## Uzum'ga chiqarish
Uzum Seller API'da **mahsulot yaratadigan endpoint yo'q** — yaratish oqimi ommaviy
yuklash fayli (`.xlsm`) orqali ketadi: backend faylni quradi → foydalanuvchi uni Uzum
shaxsiy kabinetiga qo'lda yuklaydi → `POST /uzum/seller/sync` kartochkalarni topib
`PUBLISHED` qiladi. Fayl yaratish ikki bosqichli: `preview` → `confirmed: true`.
Kontrakt: backend repo'sidagi `docs/api/Uzum.md`.

## Backend bilan bog'lanish
API kontrakti backend repo'sida Swagger/OpenAPI sifatida yuritiladi. Kontrakt o'zgarganda
backend jamoasi PR tavsifida xabar beradi; shu asosda bu repo'dagi API klient/tiplar
yangilanadi.
