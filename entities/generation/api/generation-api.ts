import { API_TAGS, baseApi, type Paginated } from '@/shared/api';
import type {
  CreateGenerationRequestPayload,
  EditImageResponse,
  GenerationRequestDetail,
  GenerationRequestListItem,
  ImageUrlResponse,
  ListGenerationRequestsQuery,
} from '../model/types';

const LIST_TAG = { type: API_TAGS.GenerationRequest, id: 'LIST' } as const;

/**
 * Multipart tana.
 *
 * Backend `ValidationPipe`da `forbidNonWhitelisted: true` — DTO'da e'lon
 * qilinmagan maydon kelsa so'rov rad etiladi. Shu sababli faqat qiymati bor
 * maydonlar qo'shiladi.
 */
function toFormData(payload: CreateGenerationRequestPayload): FormData {
  const form = new FormData();

  form.append('image', payload.image);
  form.append('categoryId', payload.categoryId);
  form.append('imageCount', String(payload.imageCount));

  if (payload.styleReferenceId) {
    form.append('styleReferenceId', payload.styleReferenceId);
  }
  if (payload.format) form.append('format', payload.format);
  if (payload.aspectRatio) form.append('aspectRatio', payload.aspectRatio);
  if (payload.language) form.append('language', payload.language);
  if (payload.fidelity) form.append('fidelity', payload.fidelity);
  if (payload.description?.trim()) {
    form.append('description', payload.description.trim());
  }
  if (payload.ctaText?.trim()) form.append('ctaText', payload.ctaText.trim());

  return form;
}

export const generationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listGenerationRequests: build.query<
      Paginated<GenerationRequestListItem>,
      ListGenerationRequestsQuery | void
    >({
      query: (params) => ({
        url: '/generation-requests',
        params: params ?? undefined,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({
                type: API_TAGS.GenerationRequest,
                id,
              })),
              LIST_TAG,
            ]
          : [LIST_TAG],
    }),

    getGenerationRequest: build.query<GenerationRequestDetail, string>({
      query: (id) => `/generation-requests/${id}`,
      providesTags: (_result, _error, id) => [
        { type: API_TAGS.GenerationRequest, id },
      ],
    }),

    createGenerationRequest: build.mutation<
      GenerationRequestDetail,
      CreateGenerationRequestPayload
    >({
      query: (payload) => ({
        url: '/generation-requests',
        method: 'POST',
        // `Content-Type` ataylab qo'yilmaydi — brauzer `boundary` bilan
        // birga o'zi to'g'ri sarlavha yozadi.
        body: toFormData(payload),
      }),
      invalidatesTags: [LIST_TAG],
    }),

    cancelGenerationRequest: build.mutation<GenerationRequestDetail, string>({
      query: (id) => ({
        url: `/generation-requests/${id}/cancel`,
        method: 'POST',
      }),
      invalidatesTags: [LIST_TAG],
      onQueryStarted: patchDetailOnSuccess((id) => id),
    }),

    retryGenerationRequest: build.mutation<GenerationRequestDetail, string>({
      query: (id) => ({
        url: `/generation-requests/${id}/retry`,
        method: 'POST',
      }),
      invalidatesTags: [LIST_TAG],
      onQueryStarted: patchDetailOnSuccess((id) => id),
    }),

    editGenerationImage: build.mutation<
      EditImageResponse,
      { requestId: string; imageId: string; prompt: string }
    >({
      query: ({ requestId, imageId, prompt }) => ({
        url: `/generation-requests/${requestId}/images/${imageId}/edit`,
        method: 'POST',
        body: { prompt },
      }),
      // Bu endpoint to'liq `detail` qaytarmaydi — shuning uchun keshni
      // qo'lda yamash o'rniga so'rov qaytadan o'qiladi. Yangi versiya
      // PENDING holatda bo'lgani uchun polling ham darhol yoqiladi.
      invalidatesTags: (_result, _error, args) => [
        { type: API_TAGS.GenerationRequest, id: args.requestId },
        LIST_TAG,
      ],
    }),

    selectGenerationImage: build.mutation<
      GenerationRequestDetail,
      { requestId: string; imageId: string }
    >({
      query: ({ requestId, imageId }) => ({
        url: `/generation-requests/${requestId}/images/${imageId}/select`,
        method: 'POST',
      }),
      onQueryStarted: patchDetailOnSuccess((args) => args.requestId),
    }),

    /** Muddati tugagan havolani yangilash uchun (presigned URL ~15 daqiqa). */
    getGenerationImageUrl: build.query<
      ImageUrlResponse,
      { requestId: string; imageId: string }
    >({
      query: ({ requestId, imageId }) =>
        `/generation-requests/${requestId}/images/${imageId}/url`,
      // Kesh saqlanmaydi: har chaqiruvda yangi muddatli havola kerak.
      keepUnusedDataFor: 0,
    }),
  }),
});

/**
 * Mutatsiya to'liq `detail` qaytargani uchun uni keshga to'g'ridan-to'g'ri
 * yozamiz — qo'shimcha GET so'rovisiz UI darhol yangilanadi.
 */
function patchDetailOnSuccess<Args>(getId: (args: Args) => string) {
  return async function onQueryStarted(
    args: Args,
    {
      dispatch,
      queryFulfilled,
    }: {
      dispatch: (action: unknown) => unknown;
      queryFulfilled: Promise<{ data: GenerationRequestDetail }>;
    },
  ) {
    try {
      const { data } = await queryFulfilled;

      dispatch(
        generationApi.util.upsertQueryData(
          'getGenerationRequest',
          getId(args),
          data,
        ),
      );
    } catch {
      // Xato mutatsiya natijasida ko'rsatiladi — kesh o'zgarmaydi.
    }
  };
}

export const {
  useListGenerationRequestsQuery,
  useGetGenerationRequestQuery,
  useCreateGenerationRequestMutation,
  useCancelGenerationRequestMutation,
  useRetryGenerationRequestMutation,
  useEditGenerationImageMutation,
  useSelectGenerationImageMutation,
  useLazyGetGenerationImageUrlQuery,
} = generationApi;
