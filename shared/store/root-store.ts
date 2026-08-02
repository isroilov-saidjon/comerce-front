import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import { baseApi } from '@/shared/api';
import { sessionReducer, sessionSliceName } from '@/entities/session';

/**
 * Store — ilovaning kompozitsiya ildizi.
 *
 * FSD bo'yicha bu `app` qatlamiga tegishli, lekin Next.js App Router'da `app/`
 * papkasi marshrutlar uchun band. Shuning uchun store shu yerda turadi va
 * **faqat shu fayl** yuqori qatlamlardan (entities/features) import qiladi.
 * Qolgan `shared/*` modullar bu qoidadan tashqarida — ular hech qachon
 * yuqoriga qaramaydi.
 *
 * Tiplashtirilgan hook'lar (`useAppSelector`, `useAppDispatch`) alohida
 * `./hooks` faylida — ular bu yerdan faqat *tip* import qiladi, shuning uchun
 * runtime'da aylanma bog'liqlik hosil bo'lmaydi.
 */
export function makeStore() {
  const store = configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      [sessionSliceName]: sessionReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });

  // `refetchOnFocus` / `refetchOnReconnect` ishlashi uchun.
  setupListeners(store.dispatch);

  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
