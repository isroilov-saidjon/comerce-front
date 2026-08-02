/**
 * Permission kodlari — backend `src/permissions/permission-codes.ts` bilan
 * bir-biriga mos bo'lishi shart. Backend kontrakti o'zgarsa, shu fayl ham
 * yangilanadi (Orchestration.md, handoff protokoli).
 *
 * Bu tekshiruvlar **faqat UX uchun**: tugmani/sahifani oldindan yashirish.
 * Haqiqiy himoya backend'dagi `PermissionGuard` — u har so'rovda DB'dan
 * amaldagi ruxsatlarni o'qiydi.
 */
export const PERMISSIONS = {
  USERS_MANAGE: 'users.manage',
  PERMISSIONS_MANAGE: 'permissions.manage',
  PRODUCT_CREATE: 'product.create',
  PRODUCT_EDIT: 'product.edit',
  PRODUCT_VIEW: 'product.view',
  CATALOG_VIEW: 'catalog.view',
  STYLES_MANAGE: 'styles.manage',
  CATEGORIES_MANAGE: 'categories.manage',
  GENERATION_RUN: 'generation.run',
  UZUM_PUBLISH: 'uzum.publish',
} as const;

export type PermissionCode = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/** Founder guruhidagi maxsus kod — barcha ruxsatlarni beradi. */
export const WILDCARD_PERMISSION = '*';

export const PERMISSION_LABELS: Record<PermissionCode, string> = {
  [PERMISSIONS.USERS_MANAGE]: 'Foydalanuvchilarni boshqarish',
  [PERMISSIONS.PERMISSIONS_MANAGE]: 'Ruxsatlarni boshqarish',
  [PERMISSIONS.PRODUCT_CREATE]: 'Mahsulot yaratish',
  [PERMISSIONS.PRODUCT_EDIT]: 'Mahsulotni tahrirlash',
  [PERMISSIONS.PRODUCT_VIEW]: 'Mahsulotlarni ko‘rish',
  [PERMISSIONS.CATALOG_VIEW]: 'Katalogni ko‘rish',
  [PERMISSIONS.STYLES_MANAGE]: 'Stil kutubxonasi',
  [PERMISSIONS.CATEGORIES_MANAGE]: 'Kategoriyalar',
  [PERMISSIONS.GENERATION_RUN]: 'Generatsiya qilish',
  [PERMISSIONS.UZUM_PUBLISH]: 'Uzum’ga chop etish',
};

/** Bitta kod: wildcard hisobga olinadi (backend guard bilan bir xil mantiq). */
export function hasPermission(
  granted: readonly string[],
  required: string,
): boolean {
  return (
    granted.includes(WILDCARD_PERMISSION) || granted.includes(required)
  );
}

/** Kamida bittasi (OR). Bo'sh ro'yxat — cheklov yo'q degani. */
export function hasAnyPermission(
  granted: readonly string[],
  required: readonly string[],
): boolean {
  if (required.length === 0) return true;

  return required.some((code) => hasPermission(granted, code));
}

/** Hammasi (AND) — backend `@RequirePermission(...)` semantikasi. */
export function hasAllPermissions(
  granted: readonly string[],
  required: readonly string[],
): boolean {
  if (required.length === 0) return true;

  return required.every((code) => hasPermission(granted, code));
}
