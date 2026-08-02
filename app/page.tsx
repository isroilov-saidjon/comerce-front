import { redirect } from 'next/navigation';

import { ROUTES } from '@/shared/config/routes';

/** Ildiz — boshqaruv paneliga; login kerak bo'lsa `AuthGuard` yo'naltiradi. */
export default function RootPage() {
  redirect(ROUTES.dashboard);
}
