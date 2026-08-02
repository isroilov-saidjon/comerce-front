import { API_TAGS, baseApi } from '@/shared/api';
import type {
  GenerationRequestListItem,
  ListGenerationRequestsQuery,
  Paginated,
} from '../model/types';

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
              { type: API_TAGS.GenerationRequest, id: 'LIST' },
            ]
          : [{ type: API_TAGS.GenerationRequest, id: 'LIST' }],
    }),
  }),
});

export const { useListGenerationRequestsQuery } = generationApi;
