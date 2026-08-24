/**
 * Seller token holati.
 *
 * Xavfsizlik: tokenning o'zi hech qanday ko'rinishda (to'liq yoki qisman)
 * qaytarilmaydi — faqat mavjudligi va oxirgi tekshiruv natijasi.
 */
export interface SellerTokenStatus {
  hasToken: boolean;
  shopId: string | null;
  shopTitle: string | null;
  lastVerifiedAt: string | null;
  lastError: string | null;
}

export interface UzumShop {
  id: string;
  title: string | null;
}

/** `POST /uzum/seller/sync` natijasi. */
export interface SellerSyncResult {
  checkedSkus: number;
  matchedSkus: number;
  publishedProducts: number;
  /** Hech narsa moslashmasa — nima qilish kerakligi haqida maslahat. */
  notice: string | null;
}

export interface SaveSellerTokenBody {
  token: string;
  shopId?: string;
}
