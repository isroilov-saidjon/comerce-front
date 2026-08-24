import type { PageQuery } from '@/shared/api';

/** Eksport job holati (backend `UzumExportStatus`). */
export const EXPORT_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
} as const;

export type ExportStatus = (typeof EXPORT_STATUS)[keyof typeof EXPORT_STATUS];

/** Hali tugamagan — bu holatda ro'yxat/detal o'zini yangilab turadi. */
export const ACTIVE_EXPORT_STATUSES: readonly ExportStatus[] = [
  EXPORT_STATUS.PENDING,
  EXPORT_STATUS.PROCESSING,
];

/**
 * Validatsiya xabari.
 *
 * `issues` eksportni bloklaydi, `warnings` — yo'q (masalan rasm nisbati
 * 3:4 emas).
 */
export interface ValidationIssue {
  /** `product`, `sku[0]`, `filter[317]` kabi manzil. */
  path: string;
  field: string;
  message: string;
}

export interface ExportPreviewProduct {
  productId: string;
  skuGroupKey: string;
  titleRu: string | null;
  skuCount: number;
  issues: ValidationIssue[];
  warnings: ValidationIssue[];
}

/**
 * Ikki bosqichli tasdiqning birinchi bosqichi — hech narsa o'zgarmaydi,
 * fayl yaratilmaydi.
 */
export interface ExportPreview {
  categoryId: number;
  categoryTitle: string;
  categoryFullPath: string;
  productCount: number;
  rowCount: number;
  templateVersion: string;
  maxRowsPerFile: number;
  /** Bitta `issue` qolsa ham `false` — eksport to'xtaydi. */
  isValid: boolean;
  products: ExportPreviewProduct[];
}

export interface ExportJobProduct {
  id: string;
  skuGroupKey: string;
  titleRu: string | null;
  rowCount: number;
}

export interface ExportJob {
  id: string;
  status: ExportStatus;
  categoryId: number;
  rowCount: number;
  fileName: string | null;
  fileBytes: number | null;
  errorMessage: string | null;
  templateVersion: string;
  confirmedAt: string | null;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  products: ExportJobProduct[];
  downloadPath: string | null;
}

export interface ExportJobListItem {
  id: string;
  status: ExportStatus;
  categoryId: number;
  productCount: number;
  rowCount: number;
  fileName: string | null;
  errorMessage: string | null;
  createdAt: string;
  completedAt: string | null;
}

export interface ExportDownloadLink {
  url: string;
  expiresIn: number;
  fileName: string | null;
}

export type ListExportsQuery = PageQuery;
