import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthUser } from '@/entities/user';
import type { SessionState } from './types';

const initialState: SessionState = {
  status: 'initializing',
  user: null,
};

/**
 * Sessiya holati.
 *
 * Diqqat: token'lar bu yerda **saqlanmaydi** — ular faqat
 * `shared/lib/token-storage`da. Bitta manba bo'lgani uchun refresh
 * (`shared/api/base-api`) va store bir-biridan chetga chiqib ketmaydi.
 */
export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    sessionEstablished(state, action: PayloadAction<AuthUser>) {
      state.status = 'authenticated';
      state.user = action.payload;
    },
    sessionCleared(state) {
      state.status = 'anonymous';
      state.user = null;
    },
  },
});

export const { sessionEstablished, sessionCleared } = sessionSlice.actions;
export const sessionReducer = sessionSlice.reducer;
export const sessionSliceName = sessionSlice.name;
