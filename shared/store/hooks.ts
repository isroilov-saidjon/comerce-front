import { useDispatch, useSelector } from 'react-redux';

// Faqat tip importi — runtime'da `root-store` bilan aylanma bog'liqlik yo'q.
import type { AppDispatch, RootState } from './root-store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
