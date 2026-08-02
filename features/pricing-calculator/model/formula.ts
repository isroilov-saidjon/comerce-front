/**
 * Uzum narx kalkulyatori — teskari yechim formulasi.
 *
 * Manba: `kundalik` loyihasidagi `src/lib/pricing.ts`.
 *
 * ⚠️ DIQQAT — loyiha invariantidan ataylab qilingan chekinish.
 *
 * `CLAUDE.md` bo'yicha frontend biznes mantiq saqlamaydi, `PRD-Frontend.md`
 * 3-bo'limida esa "frontend o'zi hech narsa hisoblamaydi" deb yozilgan. Bu
 * fayl shu qoidani buzadi. Sabab: backend'da hozircha narx moduli yo'q
 * (`comerce-backend`da products/publish Sprint 2 rejasida), shuning uchun
 * chaqiradigan endpoint mavjud emas.
 *
 * Shuning uchun chekinish quyidagicha cheklangan:
 *   1. Butun formula shu bitta faylda — boshqa joyda narx hisoblanmaydi.
 *   2. Natija **taxminiy hisob**: hech qayerga saqlanmaydi va chop etish
 *      (publish) oqimiga ulanmaydi. Uzum'ga yuboriladigan narx faqat
 *      backend'dan kelishi kerak.
 *   3. Backend'da narx endpoint'i paydo bo'lgach, shu fayl o'chiriladi va
 *      o'rniga API chaqiruvi qo'yiladi — kalkulyator UI'si o'zgarmaydi.
 *
 * Formulaning mohiyati: foizlar (komissiya, marketing, soliq/bank, prochi)
 * yakuniy sotuv narxining o'zidan ushlanadi — kaskad emas. Shuning uchun
 * ularni tannarx ustiga qo'shib bo'lmaydi:
 *
 *     Sotuv = (tannarx + foyda + upakovka + logistika) / (1 − jamiFoiz)
 *
 * Teskari yo'nalish (sotuv narxi ma'lum, tannarx qidiriladi) shu tenglamadan
 * to'g'ridan-to'g'ri kelib chiqadi:
 *
 *     Tannarx = Sotuv × (1 − jamiFoiz) − foyda − upakovka − logistika
 */

export interface SellPriceInput {
  /** Tannarx, so'mda. */
  costSum: number;
  /** Maqsad foyda, so'mda. */
  profitSum: number;
  packaging: number;
  logistics: number;
  miscPercent: number;
  marketingPercent: number;
  taxBankPercent: number;
  commissionPercent: number;
}

export interface SellPriceResult {
  sellPrice: number;
  /** 10 so'mgacha yuqoriga yaxlitlangan — amalda shu narx qo'yiladi. */
  sellPriceRounded: number;
  /** Ushlanmalar jami, foizda (0–100). */
  totalPercent: number;
  /** Sotuv narxidan ushlanadigan summa. */
  deductionSum: number;
  /** Foyda tannarxga nisbatan, foizda. */
  profitPercent: number;
}

/** Ushlanmalar jami 100% ga yetsa formula ma'noga ega bo'lmaydi. */
export const MAX_TOTAL_PERCENT = 100;

export function totalDeductionPercent(
  input: Pick<
    SellPriceInput,
    'miscPercent' | 'marketingPercent' | 'taxBankPercent' | 'commissionPercent'
  >,
): number {
  return (
    input.miscPercent +
    input.marketingPercent +
    input.taxBankPercent +
    input.commissionPercent
  );
}

/**
 * Kerakli sotuv narxini hisoblaydi.
 *
 * Ushlanmalar 100% dan oshsa `null` qaytaradi — bunday holatda hech qanday
 * narx maqsadga erishtirmaydi.
 */
export function calculateSellPrice(
  input: SellPriceInput,
): SellPriceResult | null {
  const totalPercent = totalDeductionPercent(input);

  if (totalPercent >= MAX_TOTAL_PERCENT) return null;

  const fixedCosts =
    input.costSum + input.profitSum + input.packaging + input.logistics;
  const sellPrice = fixedCosts / (1 - totalPercent / 100);

  if (!Number.isFinite(sellPrice)) return null;

  return {
    sellPrice,
    sellPriceRounded: Math.ceil(sellPrice / 10) * 10,
    totalPercent,
    deductionSum: (sellPrice * totalPercent) / 100,
    profitPercent:
      input.costSum > 0 ? (input.profitSum / input.costSum) * 100 : 0,
  };
}

// --- Teskari yo'nalish: sotuv narxi ma'lum, tannarx qidiriladi ---

export interface CostPriceInput {
  /** Uzum'dagi (yoki mo'ljallangan) sotuv narxi, so'mda. */
  sellPrice: number;
  /** Shu narxda olinishi kerak bo'lgan foyda, so'mda. */
  profitSum: number;
  packaging: number;
  logistics: number;
  miscPercent: number;
  marketingPercent: number;
  taxBankPercent: number;
  commissionPercent: number;
}

export interface CostPriceResult {
  /** Mahsulotni ko'pi bilan shu narxga sotib olish mumkin. */
  maxCost: number;
  /** Ushlanmalardan keyin sotuvchiga qaytadigan summa. */
  netReceived: number;
  deductionSum: number;
  totalPercent: number;
  /** Foyda topilgan tannarxga nisbatan, foizda. */
  profitPercent: number;
  /**
   * `false` — bu sotuv narxida ko'rsatilgan foyda va xarajatlarni qoplab
   * bo'lmaydi (tannarx uchun joy qolmaydi yoki manfiy chiqadi).
   */
  isViable: boolean;
}

/**
 * Berilgan sotuv narxida maqsad foydani olish uchun tannarx qanchagacha
 * bo'lishi mumkinligini hisoblaydi.
 *
 * Ushlanmalar 100% dan oshsa `null` qaytaradi.
 */
export function calculateCostPrice(
  input: CostPriceInput,
): CostPriceResult | null {
  const totalPercent = totalDeductionPercent(input);

  if (totalPercent >= MAX_TOTAL_PERCENT) return null;

  const netReceived = input.sellPrice * (1 - totalPercent / 100);
  const maxCost =
    netReceived - input.profitSum - input.packaging - input.logistics;

  if (!Number.isFinite(maxCost)) return null;

  return {
    maxCost,
    netReceived,
    deductionSum: (input.sellPrice * totalPercent) / 100,
    totalPercent,
    profitPercent: maxCost > 0 ? (input.profitSum / maxCost) * 100 : 0,
    isViable: maxCost > 0,
  };
}
