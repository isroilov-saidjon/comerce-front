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

## Backend bilan bog'lanish
API kontrakti backend repo'sida Swagger/OpenAPI sifatida yuritiladi. Kontrakt o'zgarganda
backend jamoasi PR tavsifida xabar beradi; shu asosda bu repo'dagi API klient/tiplar
yangilanadi.
