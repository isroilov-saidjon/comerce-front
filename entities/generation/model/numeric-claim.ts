/**
 * Rasmga chiziladigan matnda raqamli da'vo taqiqi.
 *
 * Naqsh backend `ai-orchestration/prompt-builder.ts`dagi
 * `NUMERIC_CLAIM_PATTERN` bilan aynan bir xil. Narx, chegirma foizi, miqdor
 * va muddat rasmga chizilmaydi — bu qoida CTA matni uchun ham, tahrirlash
 * ko'rsatmasi uchun ham amal qiladi.
 *
 * Frontend nusxasi UX uchun: foydalanuvchi so'rov yubormasdan xatoni ko'radi.
 * Haqiqiy tekshiruv backend DTO'sida (`NoNumericClaimConstraint`).
 */
const NUMERIC_CLAIM_PATTERN =
  /[\p{Nd}]|%|₽|€|\$|£|¥|\bso['‘’]?m\b|\bsum\b|\bUZS\b|\bUSD\b|\bруб\b/iu;

/** Qoidabuzarlik topilsa — topilgan bo'lak, aks holda `null`. */
export function findNumericClaim(text: string): string | null {
  return NUMERIC_CLAIM_PATTERN.exec(text)?.[0] ?? null;
}
