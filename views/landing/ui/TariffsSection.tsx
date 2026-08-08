'use client';

import { Check } from 'lucide-react';
import Link from 'next/link';

import { useSession } from '@/entities/session';
import { LANDING_SECTIONS, ROUTES } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';
import { Badge, Button } from '@/shared/ui';

/**
 * Tariflar — hozircha statik marketing ma'lumoti.
 *
 * Backend'da billing kontrakti paydo bo'lganda bu ro'yxat API'dan olinadi;
 * shuning uchun narxlar bir joyda, massiv sifatida turadi.
 */
const TARIFFS = [
  {
    name: 'Bepul',
    tagline: 'Sinab ko‘rish uchun',
    price: '0 so‘m',
    cta: 'Boshlash',
    featured: false,
    features: [
      'Oyiga 10 generatsiya',
      '1 mahsulot kartochkasi',
      'Stil kutubxonasi (asosiy)',
    ],
  },
  {
    name: 'Pro',
    tagline: 'O‘sib borayotgan do‘konlar uchun',
    price: '299 000 so‘m',
    cta: 'Pro‘ni tanlash',
    featured: true,
    features: [
      'Oyiga 200 generatsiya',
      'Cheksiz mahsulot kartochkasi',
      'To‘liq stil kutubxonasi',
      'Uzum‘ga avtomatik joylash',
    ],
  },
  {
    name: 'Biznes',
    tagline: 'Jamoa va ko‘p mahsulot uchun',
    price: '799 000 so‘m',
    cta: 'Biznes‘ni tanlash',
    featured: false,
    features: [
      'Cheksiz generatsiya',
      'Jamoa a’zolari va ruxsatlar',
      'Ustuvor qo‘llab-quvvatlash',
    ],
  },
];

export function TariffsSection() {
  const { status } = useSession();
  const href = status === 'authenticated' ? ROUTES.dashboard : ROUTES.login;

  return (
    <section
      id={LANDING_SECTIONS.tariffs.slice(1)}
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <h2 className="text-[34px] font-bold tracking-tight sm:text-[40px]">
            Har bosqich uchun tarif
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Kichik do‘kondan boshlab, katta sotuvchigacha.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {TARIFFS.map((tariff) => (
            <div
              key={tariff.name}
              className={cn(
                'relative flex flex-col rounded-2xl p-9',
                tariff.featured
                  ? 'border-2 border-primary bg-elevated shadow-xl shadow-primary/20'
                  : 'border border-border-strong bg-elevated',
              )}
            >
              {tariff.featured ? (
                <Badge className="bg-brand absolute -top-3 right-8 text-white">
                  Eng ommabop
                </Badge>
              ) : null}

              <h3 className="text-lg font-bold">{tariff.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground/70">
                {tariff.tagline}
              </p>

              <p className="mt-6 font-display text-4xl font-extrabold">
                {tariff.price}
              </p>
              <p className="mt-1 text-sm text-muted-foreground/70">oyiga</p>

              <Button
                asChild
                variant={tariff.featured ? 'default' : 'outline'}
                className="mt-7 w-full"
              >
                <Link href={href}>{tariff.cta}</Link>
              </Button>

              <ul className="mt-7 flex flex-col gap-3.5">
                {tariff.features.map((feature) => (
                  <li
                    key={feature}
                    className={cn(
                      'flex items-start gap-2.5 text-sm',
                      tariff.featured ? 'text-on-accent' : 'text-muted-foreground',
                    )}
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-icon-accent"
                      strokeWidth={2.5}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
