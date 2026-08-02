/** `GET /api/categories` elementi. */
export interface Category {
  id: string;
  name: string;
  slug: string;
  uzumCategoryId: string | null;
  isActive: boolean;
  /** Shu kategoriyaga biriktirilgan stillar soni. */
  styleCount: number;
}

/**
 * `GET /api/styles` elementi.
 *
 * `promptFragment` ataylab qaytarilmaydi — bu ichki prompt materiali,
 * frontend uni hech qachon ko'rmaydi.
 */
export interface StyleReference {
  id: string;
  title: string;
  description: string | null;
  category: { id: string; name: string } | null;
  sortOrder: number;
  isActive: boolean;
  /** Muddatli havola (backend presigned URL beradi). */
  previewUrl: string;
}

export interface ListCategoriesQuery {
  activeOnly?: boolean;
  skip?: number;
  take?: number;
}

export interface ListStylesQuery {
  /** Berilsa: shu kategoriyaning stillari + umumiy (kategoriyasiz) stillar. */
  categoryId?: string;
  activeOnly?: boolean;
  skip?: number;
  take?: number;
}
