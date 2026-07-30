# PRD — Comerce Frontend (Next.js)

Versiya: 1.0 (Faza 1 — MVP) | Sana: 2026-07-30 | Manba: ComerceTZ.docx

## 1. Maqsad va chegara

Frontend — **faqat taqdimot qatlami**. Hech qanday biznes mantiq, DB so'rovi, maxfiy kalit
(Uzum token, Gemini/Groq kalitlari) frontend kodida yoki client-side'da bo'lmasligi kerak.
Barcha ma'lumot va harakatlar NestJS REST API orqali amalga oshadi. Next.js server
komponentlari ham faqat backend API'ni chaqiradi, o'zi biznes qaror qabul qilmaydi.

## 2. Sahifalar / oqimlar

| Sahifa | Tavsif |
| --- | --- |
| `/login` | Telegram botga deep-link + qaytgandan keyin OTP kiritish formasi |
| `/dashboard` | Mahsulotlar ro'yxati, holatlari (draft/ready/published) |
| `/products/new` | Wizard: nom/ma'lumot → kategoriya → stil tanlash → generatsiya |
| `/products/:id/generate` | Generatsiya holati (pending/processing/completed/failed), natijalar galereyasi |
| `/products/:id/publish` | Uzum preview + majburiy tasdiq modali ("Ha, chop etilsin") |
| `/publish-jobs` | Chop etilgan mahsulotlar va Uzum holati (faol/kutilmoqda/xato) |
| `/admin/permissions` | Foydalanuvchilarga permission/permission-group biriktirish (faqat `users.manage`) |
| `/profile` | Ism, telegram username, telefon (faqat ko'rish) |

## 3. Asosiy komponentlar

- **OtpForm** — 1 daqiqalik countdown, xato holatini ko'rsatish
- **StyleLibraryPicker** — kategoriya bo'yicha filtrlangan stil kartochkalari
- **GenerationJobStatus** — polling (masalan 2s interval) yoki WebSocket orqali holatni
  yangilaydi; `failed` holatida sabab va "qayta urinish" tugmasi
- **ProductPreviewCard** — tanlangan kartochka rasm(lar)ini ko'rsatadi, "asosiy kartochka"
  belgilash
- **UzumPublishPreview** — Uzum'da qanday ko'rinishini backend'dan olingan ma'lumot asosida
  render qiladi (frontend o'zi hech narsa hisoblamaydi)
- **ConfirmPublishModal** — ikkinchi bosqichli tasdiq; checkbox + tugma bosilmaguncha
  `POST /publish` chaqirilmaydi
- **PermissionMatrixEditor** — admin uchun jadval ko'rinishida foydalanuvchi × permission

## 4. UX holatlari (har bir async operatsiya uchun majburiy)

`idle → loading → success` yoki `idle → loading → error (retry tugmasi bilan)`. Generatsiya va
publish operatsiyalari uzoq davom etishi mumkinligi haqida foydalanuvchiga aniq signal
(progress indikator, taxminiy vaqt) ko'rsatiladi.

## 5. Qat'iy qoidalar

- Frontend hech qachon Gemini/Groq/Anthropic yoki Uzum API'ni to'g'ridan-to'g'ri chaqirmaydi.
- Narx yoki chop etish kabi yakuniy harakatlar uchun UI har doim aniq, ortga qaytarib
  bo'lmaydigan tasdiq bosqichini ko'rsatishi shart (bitta tugma bosish yetarli emas).
- Forma validatsiyasi backend DTO bilan bir xil qoidalarga asoslanadi (zod yoki shunga o'xshash
  sxema backend kontraktidan generatsiya qilinishi tavsiya etiladi).
- Muvaffaqiyatsiz Uzum/AI chaqiruvlarida foydalanuvchiga texnik xato emas, tushunarli xabar
  ko'rsatiladi.

## 6. Qabul qilish mezonlari

- Har bir sahifa mos backend endpoint'i bilan to'liq integratsiyalashgan (mock ma'lumotsiz)
- Barcha async holatlar (loading/error/retry) qo'lda test qilingan
- Permission'ga ega bo'lmagan foydalanuvchi tegishli tugma/sahifani umuman ko'rmaydi (backend
  403 qaytarsa ham, UX darajasida oldindan yashiriladi)
