import { API_TAGS, baseApi, type Paginated } from '@/shared/api';
import type { ListProductsQuery, ProductListItem } from '../model/types';

/**
 * Kartochkalarni o'qish.
 *
 * Bu yerda faqat ro'yxat bor — kartochka yaratish/tahrirlash alohida
 * modul (`product.create` / `product.edit` ruxsatlari). Eksport oqimiga
 * tanlash uchun shu ro'yxatning o'zi yetarli.
 */
export const productApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listProducts: build.query<
      Paginated<ProductListItem>,
      ListProductsQuery | void
    >({
      query: (params) => ({ url: '/products', params: params ?? undefined }),
      providesTags: (result) => [
        { type: API_TAGS.Product, id: 'LIST' },
        ...(result?.items ?? []).map((item) => ({
          type: API_TAGS.Product,
          id: item.id,
        })),
      ],
    }),
  }),
});

export const { useListProductsQuery } = productApi;
