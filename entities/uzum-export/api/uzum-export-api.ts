import { API_TAGS, baseApi, type Paginated } from '@/shared/api';
import type {
  ExportDownloadLink,
  ExportJob,
  ExportJobListItem,
  ExportPreview,
  ListExportsQuery,
} from '../model/types';

export const uzumExportApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /**
     * Ikki bosqichli tasdiqning birinchi bosqichi.
     *
     * Backend'da ham `POST`, chunki mahsulotlar ro'yxati uzun bo'lishi
     * mumkin — lekin hech narsa o'zgartirmaydi, shuning uchun bu yerda
     * `invalidatesTags` yo'q.
     */
    previewExport: build.mutation<ExportPreview, { productIds: string[] }>({
      query: (body) => ({
        url: '/uzum/exports/preview',
        method: 'POST',
        body,
      }),
    }),

    /**
     * Faylni yaratish. `confirmed: true` majburiy — backend aks holda 400
     * qaytaradi, shuning uchun UI ham oldin `previewExport` ni ko'rsatadi.
     */
    createExport: build.mutation<
      ExportJob,
      { productIds: string[]; confirmed: true }
    >({
      query: (body) => ({ url: '/uzum/exports', method: 'POST', body }),
      invalidatesTags: [
        { type: API_TAGS.UzumExport, id: 'LIST' },
        // Eksport mahsulotlarni `EXPORTED` holatiga o'tkazadi.
        { type: API_TAGS.Product, id: 'LIST' },
      ],
    }),

    listExports: build.query<
      Paginated<ExportJobListItem>,
      ListExportsQuery | void
    >({
      query: (params) => ({
        url: '/uzum/exports',
        params: params ?? undefined,
      }),
      providesTags: [{ type: API_TAGS.UzumExport, id: 'LIST' }],
    }),

    getExport: build.query<ExportJob, string>({
      query: (id) => ({ url: `/uzum/exports/${id}` }),
      providesTags: (_result, _error, id) => [
        { type: API_TAGS.UzumExport, id },
      ],
    }),

    /**
     * Muddatli yuklab olish havolasi — har chaqiruvda yangisi quriladi,
     * shuning uchun kesh qilinmaydi (`lazy` sifatida ishlatiladi).
     */
    getExportDownloadUrl: build.query<ExportDownloadLink, string>({
      query: (id) => ({ url: `/uzum/exports/${id}/download` }),
      keepUnusedDataFor: 0,
    }),

    /** Faqat `FAILED` uchun; qayta tasdiq talab qilinmaydi. */
    retryExport: build.mutation<ExportJob, string>({
      query: (id) => ({ url: `/uzum/exports/${id}/retry`, method: 'POST' }),
      invalidatesTags: (_result, _error, id) => [
        { type: API_TAGS.UzumExport, id },
        { type: API_TAGS.UzumExport, id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useCreateExportMutation,
  useGetExportQuery,
  useLazyGetExportDownloadUrlQuery,
  useListExportsQuery,
  usePreviewExportMutation,
  useRetryExportMutation,
} = uzumExportApi;
