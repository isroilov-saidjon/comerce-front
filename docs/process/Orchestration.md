# Orchestration — Comerce jamoa ish oqimi

Versiya: 1.0 | Sana: 2026-07-30

## 1. Rollar va hujjatlar xaritasi

| Rol | Hujjat | Vazifa |
| --- | --- | --- |
| PM | `06-SKILL-PM.md` | Backlog, ustuvorlik, PRD egasi, release qarori |
| Backend Engineer | `03-SKILL-Backend-Engineer.md` + `01-PRD-Backend.md` | NestJS, DB, AI orkestratsiya, Uzum integratsiya |
| Frontend Engineer | `04-SKILL-Frontend-Engineer.md` + `02-PRD-Frontend.md` | Next.js UI, backend bilan integratsiya |
| QA Engineer | `05-SKILL-QA-Engineer.md` | Test rejasi, xavfsizlik invariantlarini tekshirish, sign-off |

Barcha rollar `07-AI-Configuration.md`dagi qoidalarga rioya qiladi — bu hujjat AI bilan
bog'liq har qanday ishning yagona manba-haqiqatidir.

## 2. Umumiy oqim (yuqori darajada)

```
PM: backlog/PRD → Backend: API kontrakt (Swagger/OpenAPI) → Frontend: UI integratsiya
                                    │
                                    ▼
                        QA: test reja + tekshiruv → PM: release qarori
```

## 3. Sprint tuzilishi (Faza 1 — MVP)

1. **Sprint 0 — Poydevor**: docker-compose stack, Auth (Telegram OTP), Permission tizimi.
   Chiqish: Backend va Frontend ikkalasi ham login qila oladi, permission tekshiruvi ishlaydi.
2. **Sprint 1 — Modul 1 (Rasm generatsiyasi)**: kategoriya/stil, generatsiya oqimi, BullMQ,
   Gemini integratsiya. QA: xavfsizlik qoidasi (narx/matn chizilmasligi) tekshiruvi.
3. **Sprint 2 — Modul 2 (Uzum publish)**: preview, tasdiq bosqichi, PublishJob, retry. QA:
   tasdiqsiz publish qilib bo'lmasligini tasdiqlash — bu **release blocker** test.
4. **Sprint 3 — Mustahkamlash**: regressiya, monitoring, xatarlar reestridagi punktlarni yopish.

## 4. Handoff protokoli (Backend ↔ Frontend)

- Har bir modul boshlanishidan oldin Backend **API kontraktini** (endpoint, DTO, status
  kodlar) Swagger/OpenAPI sifatida repo'ga qo'yadi va PM/Frontend bilan kelishadi
- Frontend UI ishini shu kontrakt asosida (mock server yoki Swagger'dan generatsiya qilingan
  tip bilan) boshlaydi — backend to'liq tayyor bo'lishini kutib o'tirmaydi
- Kontraktda o'zgarish bo'lsa — Backend PR tavsifida aniq belgilaydi, Frontend shu PR'ga
  bog'liq qilib o'z ishini yangilaydi

## 5. Git / PR konventsiyasi

- Branch: `feature/<modul>-<qisqa-tavsif>` (masalan `feature/generation-bullmq-queue`)
- Har bir PR: qaysi PRD bo'limiga tegishli ekanligi, qanday test qilingani tavsif qilinadi
- **Merge sharti**: kamida bitta code review + tegishli bo'lsa QA tomonidan kritik
  stsenariylarning tekshirilgani (ayniqsa xavfsizlik invariantlari — draft/confirm, token
  exposure)
- `main`'ga to'g'ridan-to'g'ri push yo'q

## 6. RACI (soddalashtirilgan)

| Vazifa turi | PM | Backend | Frontend | QA |
| --- | --- | --- | --- | --- |
| PRD/talablar | R/A | C | C | C |
| API kontrakt | I | R/A | C | I |
| UI implementatsiya | I | C | R/A | I |
| AI prompt/xavfsizlik qoidalari | A | R | I | C |
| Test reja va sign-off | A | C | C | R |
| Release qarori | R/A | C | C | C |

(R=Responsible, A=Accountable, C=Consulted, I=Informed)

## 7. Eskalatsiya

Bloker (masalan Uzum API kutilmagan xatosi, Gemini rad javobi, permission arxitekturasidagi
noaniqlik) aniqlanishi bilan — kutib o'tirilmasdan PM'ga xabar beriladi. PM 24 soat ichida
ustuvorlikni qayta ko'rib chiqadi yoki chegara (scope) bo'yicha qaror qabul qiladi.

## 8. Definition of Ready / Definition of Done (umumiy)

**Ready** (ishni boshlash uchun): tegishli PRD bo'limi mavjud, API kontrakt kelishilgan
(agar frontend ishi bo'lsa), qabul mezonlari Gherkin formatida yozilgan.

**Done** (vazifani yopish uchun): tegishli SKILL fayldagi "Definition of Done" ro'yxati
to'liq bajarilgan, PR merge qilingan, QA kritik stsenariylarni tasdiqlagan (agar kerak bo'lsa).
