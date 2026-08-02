import { API_TAGS, baseApi, type Paginated } from '@/shared/api';
import type {
  Category,
  ListCategoriesQuery,
  ListStylesQuery,
  StyleReference,
} from '../model/types';

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listCategories: build.query<
      Paginated<Category>,
      ListCategoriesQuery | void
    >({
      query: (params) => ({ url: '/categories', params: params ?? undefined }),
      providesTags: [{ type: API_TAGS.Category, id: 'LIST' }],
    }),

    listStyles: build.query<Paginated<StyleReference>, ListStylesQuery | void>({
      query: (params) => ({ url: '/styles', params: params ?? undefined }),
      providesTags: [{ type: API_TAGS.Style, id: 'LIST' }],
    }),
  }),
});

export const { useListCategoriesQuery, useListStylesQuery } = catalogApi;
