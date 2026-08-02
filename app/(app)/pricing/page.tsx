import type { Metadata } from 'next';

import { PricingPage } from '@/views/pricing';

export const metadata: Metadata = {
  title: 'Narx kalkulyatori — CoMerce',
};

/**
 * Permission talab qilinmaydi: kalkulyator hech qanday backend so'rovi
 * yubormaydi va hech narsani saqlamaydi — himoya qiladigan ma'lumot yo'q.
 */
export default function Page() {
  return <PricingPage />;
}
