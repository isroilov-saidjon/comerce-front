import type { PageQuery } from '@/shared/api';

/**
 * Kartochka hayot sikli (backend `ProductStatus`).
 *
 * `READY` — validatsiyadan to'liq o'tgan, eksportga tayyor.
 * `EXPORTED` — `.xlsm` fayl yaratilgan, Uzum'ga yuklash kutilmoqda.
 * `PUBLISHED` — Seller API sinxronizatsiyasi Uzum'da topgan.
 */
export const PRODUCT_STATUS = {
  DRAFT: 'DRAFT',
  READY: 'READY',
  EXPORTED: 'EXPORTED',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
} as const;

export type ProductStatus =
  (typeof PRODUCT_STATUS)[keyof typeof PRODUCT_STATUS];

/** AI matn qoralamasining holati (backend `AiContentStatus`). */
export const AI_CONTENT_STATUS = {
  NONE: 'NONE',
  DRAFT: 'DRAFT',
  CONFIRMED: 'CONFIRMED',
} as const;

export type AiContentStatus =
  (typeof AI_CONTENT_STATUS)[keyof typeof AI_CONTENT_STATUS];

/** Uzum kategoriyasi — id Uzum'niki, bizning uuid emas. */
export interface UzumCategoryRef {
  id: number;
  title: string;
  fullPath: string;
}

export interface ProductListItem {
  id: string;
  status: ProductStatus;
  /** Shablondagi «Группировка SKU» — seller ichida takrorlanmaydi. */
  skuGroupKey: string;
  titleRu: string | null;
  titleUz: string | null;
  brand: string | null;
  aiStatus: AiContentStatus;
  category: UzumCategoryRef | null;
  skuCount: number;
  imageCount: number;
  updatedAt: string;
}

export interface ListProductsQuery extends PageQuery {
  status?: ProductStatus;
  uzumCategoryId?: number;
  search?: string;
}

/** Faqat shu holatdagi kartochkalarni eksportga qo'shish mantiqiy. */
export const EXPORTABLE_PRODUCT_STATUSES: readonly ProductStatus[] = [
  PRODUCT_STATUS.READY,
  PRODUCT_STATUS.EXPORTED,
];
