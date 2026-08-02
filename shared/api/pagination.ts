/**
 * Backend'ning ro'yxat javoblari uchun umumiy shakl
 * (`{ items, total, skip, take }`) — barcha `list` endpoint'larida bir xil.
 */
export interface Paginated<T> {
  items: T[];
  total: number;
  skip: number;
  take: number;
}

/** Sahifalash so'rovi. */
export interface PageQuery {
  skip?: number;
  take?: number;
}
