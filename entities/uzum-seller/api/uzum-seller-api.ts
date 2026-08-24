import { API_TAGS, baseApi } from '@/shared/api';
import type {
  SaveSellerTokenBody,
  SellerSyncResult,
  SellerTokenStatus,
  UzumShop,
} from '../model/types';

export const uzumSellerApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSellerTokenStatus: build.query<SellerTokenStatus, void>({
      query: () => ({ url: '/uzum/seller/token' }),
      providesTags: [{ type: API_TAGS.UzumSeller, id: 'TOKEN' }],
    }),

    /** Backend saqlashdan oldin tokenni Uzum'ga so'rov bilan tekshiradi. */
    saveSellerToken: build.mutation<SellerTokenStatus, SaveSellerTokenBody>({
      query: (body) => ({ url: '/uzum/seller/token', method: 'PUT', body }),
      invalidatesTags: [{ type: API_TAGS.UzumSeller, id: 'TOKEN' }],
    }),

    deleteSellerToken: build.mutation<{ hasToken: false }, void>({
      query: () => ({ url: '/uzum/seller/token', method: 'DELETE' }),
      invalidatesTags: [{ type: API_TAGS.UzumSeller, id: 'TOKEN' }],
    }),

    listSellerShops: build.query<{ items: UzumShop[] }, void>({
      query: () => ({ url: '/uzum/seller/shops' }),
      providesTags: [{ type: API_TAGS.UzumSeller, id: 'SHOPS' }],
    }),

    /**
     * Uzum'dagi SKU'larni kartochkalarga bog'laydi; topilganlari
     * `PUBLISHED` bo'ladi — shuning uchun mahsulot ro'yxati yangilanadi.
     */
    syncSellerProducts: build.mutation<SellerSyncResult, void>({
      query: () => ({ url: '/uzum/seller/sync', method: 'POST' }),
      invalidatesTags: [{ type: API_TAGS.Product, id: 'LIST' }],
    }),

    /** Narx foydalanuvchi ko'radigan qiymat — `confirmed: true` majburiy. */
    syncProductPrices: build.mutation<
      { productId: string; updatedSkus: number },
      { productId: string; confirmed: true }
    >({
      query: ({ productId, ...body }) => ({
        url: `/uzum/seller/products/${productId}/prices`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, { productId }) => [
        { type: API_TAGS.Product, id: productId },
      ],
    }),
  }),
});

export const {
  useDeleteSellerTokenMutation,
  useGetSellerTokenStatusQuery,
  useListSellerShopsQuery,
  useSaveSellerTokenMutation,
  useSyncProductPricesMutation,
  useSyncSellerProductsMutation,
} = uzumSellerApi;
