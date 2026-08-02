/** Backend `GenerationStatus` enum'i (Prisma). */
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

/** Hali tugamagan — polling davom etadi. */
export const ACTIVE_GENERATION_STATUSES: readonly GenerationStatus[] = [
  GENERATION_STATUS.PENDING,
  GENERATION_STATUS.PROCESSING,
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

export interface Paginated<T> {
  items: T[];
  total: number;
  skip: number;
  take: number;
}

export interface ListGenerationRequestsQuery {
  status?: GenerationStatus;
  categoryId?: string;
  skip?: number;
  take?: number;
}
