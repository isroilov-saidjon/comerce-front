/** Backend `GenerationStatus` enum'i (Prisma) — butun so'rov holati. */
export const GENERATION_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  PARTIAL: 'PARTIAL',
  CANCELLED: 'CANCELLED',
} as const;

export type GenerationStatus =
  (typeof GENERATION_STATUS)[keyof typeof GENERATION_STATUS];

/** Backend `GenerationImageStatus` — bitta rasm holati. */
export const GENERATION_IMAGE_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export type GenerationImageStatus =
  (typeof GENERATION_IMAGE_STATUS)[keyof typeof GENERATION_IMAGE_STATUS];

/** Hali tugamagan — polling davom etadi. */
export const ACTIVE_GENERATION_STATUSES: readonly GenerationStatus[] = [
  GENERATION_STATUS.PENDING,
  GENERATION_STATUS.PROCESSING,
];

export const ACTIVE_IMAGE_STATUSES: readonly GenerationImageStatus[] = [
  GENERATION_IMAGE_STATUS.PENDING,
  GENERATION_IMAGE_STATUS.PROCESSING,
];

/** `GET /api/generation-requests` ro'yxat elementi. */
export interface GenerationRequestListItem {
  id: string;
  status: GenerationStatus;
  category: { id: string; name: string } | null;
  imageCount: number;
  totalImages: number;
  errorMessage: string | null;
  createdAt: string;
  completedAt: string | null;
}

/** Bitta variant (yoki uning tahrirlangan versiyasi). */
export interface GenerationImage {
  id: string;
  /** Nechanchi variant (1-based tartib). */
  position: number;
  /** Tahrirlash har safar yangi versiya yaratadi — asl rasm o'chmaydi. */
  version: number;
  status: GenerationImageStatus;
  /** Tahrir natijasi bo'lsa — qaysi rasmdan kelib chiqqani. */
  parentImageId: string | null;
  editPrompt: string | null;
  isSelected: boolean;
  errorMessage: string | null;
  /** Muddatli havola; rasm tayyor bo'lmasa `null`. */
  url: string | null;
  completedAt: string | null;
}

export interface GenerationSettings {
  imageCount: number;
  format: ImageFormat;
  aspectRatio: ImageAspectRatio;
  language: ContentLanguage;
  fidelity: ProductFidelity;
  description: string | null;
  ctaText: string | null;
}

/** `GET /api/generation-requests/:id` — polling uchun asosiy shakl. */
export interface GenerationRequestDetail {
  id: string;
  status: GenerationStatus;
  productId: string | null;
  category: { id: string; name: string } | null;
  styleReference: { id: string; title: string } | null;
  settings: GenerationSettings;
  /** Model chaqiruvlari xarajat nazorati uchun cheklangan. */
  attemptsUsed: number;
  attemptsLimit: number;
  errorMessage: string | null;
  images: GenerationImage[];
  createdAt: string;
  completedAt: string | null;
}

// --- Sozlama enum'lari (backend Prisma enum'lari bilan bir xil) ---

export const IMAGE_FORMAT = {
  PNG: 'PNG',
  JPEG: 'JPEG',
  WEBP: 'WEBP',
} as const;

export type ImageFormat = (typeof IMAGE_FORMAT)[keyof typeof IMAGE_FORMAT];

export const IMAGE_ASPECT_RATIO = {
  RATIO_1_1: 'RATIO_1_1',
  RATIO_3_4: 'RATIO_3_4',
  RATIO_4_3: 'RATIO_4_3',
  RATIO_9_16: 'RATIO_9_16',
  RATIO_16_9: 'RATIO_16_9',
} as const;

export type ImageAspectRatio =
  (typeof IMAGE_ASPECT_RATIO)[keyof typeof IMAGE_ASPECT_RATIO];

export const CONTENT_LANGUAGE = {
  UZ: 'UZ',
  RU: 'RU',
  EN: 'EN',
} as const;

export type ContentLanguage =
  (typeof CONTENT_LANGUAGE)[keyof typeof CONTENT_LANGUAGE];

export const PRODUCT_FIDELITY = {
  STRICT: 'STRICT',
  ADAPTIVE: 'ADAPTIVE',
} as const;

export type ProductFidelity =
  (typeof PRODUCT_FIDELITY)[keyof typeof PRODUCT_FIDELITY];

// --- So'rov (request) shakllari ---

export interface ListGenerationRequestsQuery {
  status?: GenerationStatus;
  categoryId?: string;
  skip?: number;
  take?: number;
}

/** `POST /api/generation-requests` — multipart/form-data. */
export interface CreateGenerationRequestPayload {
  image: File;
  categoryId: string;
  styleReferenceId?: string;
  imageCount: number;
  format?: ImageFormat;
  aspectRatio?: ImageAspectRatio;
  language?: ContentLanguage;
  fidelity?: ProductFidelity;
  description?: string;
  ctaText?: string;
}

/** `GET /api/generation-requests/:id/images/:imageId/url`. */
export interface ImageUrlResponse {
  url: string;
  expiresIn: number;
  mimeType: string;
}

/**
 * `POST .../images/:imageId/edit` javobi.
 *
 * Boshqa amallardan farqli — bu endpoint to'liq `detail` emas, faqat yangi
 * yaratilgan versiya haqidagi qisqa ma'lumotni qaytaradi. To'liq holat
 * keyingi `GET /generation-requests/:id` bilan olinadi.
 */
export interface EditImageResponse {
  requestId: string;
  imageId: string;
  parentImageId: string;
  version: number;
  status: GenerationImageStatus;
}
