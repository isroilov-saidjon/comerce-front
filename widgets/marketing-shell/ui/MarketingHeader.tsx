'use client';

import Link from 'next/link';

import { useSession } from '@/entities/session';
import { ThemeToggle } from '@/features/theme-toggle';
import { LANDING_SECTIONS, ROUTES } from '@/shared/config/routes';
import { BrandMark, Button } from '@/shared/ui';

const NAV = [
  { href: LANDING_SECTIONS.howItWorks, label: 'Qanday ishlaydi' },
  { href: LANDING_SECTIONS.tariffs, label: 'Narxlar' },
  { href: LANDING_SECTIONS.faq, label: 'FAQ' },
];

/**
 * Guest sahifalar uchun tepa panel.
 *
 * Login qilgan foydalanuvchi uchun CTA "Kirish" o'rniga to'g'ridan-to'g'ri
 * boshqaruv paneliga olib boradi.
 */
export function MarketingHeader() {
  const { status } = useSession();
  const isAuthenticated = status === 'authenticated';

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-6 lg:px-8">
        <Link href={ROUTES.home} aria-label="Bosh sahifa">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button asChild className="rounded-full px-5.5">
            <Link href={isAuthenticated ? ROUTES.dashboard : ROUTES.login}>
              {isAuthenticated ? 'Boshqaruv paneli' : 'Kirish'}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
