'use client';

import { ImageIcon } from 'lucide-react';
import Link from 'next/link';

import { useSession } from '@/entities/session';
import { LANDING_SECTIONS, ROUTES } from '@/shared/config/routes';
import { Badge, Button, Card } from '@/shared/ui';

const STATS = [
  { value: '30 son.', label: 'o‘rtacha generatsiya' },
  { value: '100%', label: 'tasdig‘ingiz bilan chop etiladi' },
];

export function HeroSection() {
  const { status } = useSession();
  const startHref =
    status === 'authenticated' ? ROUTES.dashboard : ROUTES.login;

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
      <div>
        <Badge
          variant="accent"
          className="mb-7 gap-2 border border-border-strong bg-elevated px-3.5 py-1.5 text-xs"
        >
          <span
            aria-hidden
            className="size-1.5 rounded-full bg-brand-accent"
          />
          Uzum Seller uchun rasmiy integratsiya
        </Badge>

        <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Mahsulot kartochkasini <span className="text-icon-accent">AI</span>{' '}
          yaratadi, Uzum‘ga{' '}
          <span className="text-icon-accent">bir bosishda</span> chiqadi
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
          Nomini kiriting, stilni tanlang — sifatli kartochka rasmini AI
          generatsiya qiladi. Siz faqat tasdiqlaysiz, qolganini Comerce Uzum‘ga
          joylaydi.
        </p>

        <div className="mt-9 flex flex-wrap gap-3.5">
          <Button asChild size="lg">
            <Link href={startHref}>Bepul boshlash</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={LANDING_SECTIONS.howItWorks}>Qanday ishlaydi</a>
          </Button>
        </div>

        <dl className="mt-12 flex gap-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-[28px] font-bold">
                {stat.value}
              </dt>
              <dd className="text-sm text-muted-foreground/70">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Card className="gap-0 p-5 shadow-2xl shadow-brand-accent/20">
        <div className="mb-3.5 flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            Generatsiya natijasi
          </span>
          <Badge variant="success">Tayyor</Badge>
        </div>

        {/* Namuna joyi — real natija dashboard'da ko'rsatiladi. */}
        <div className="flex h-85 items-center justify-center rounded-xl border border-border bg-chip">
          <span className="flex flex-col items-center gap-2 text-muted-foreground/70">
            <ImageIcon className="size-7" strokeWidth={1.5} />
            <span className="text-xs">Mahsulot kartochkasi</span>
          </span>
        </div>

        <div className="mt-4 flex gap-2.5">
          <div className="flex-1 truncate rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-semibold text-muted-foreground">
            Naushnik Pro X2
          </div>
          <Button asChild>
            <Link href={startHref}>Qabul qilish</Link>
          </Button>
        </div>
      </Card>
    </section>
  );
}
