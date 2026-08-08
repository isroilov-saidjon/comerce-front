'use client';

import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

import { BotChatPreview, OtpLoginForm } from '@/features/auth-otp-login';
import { ThemeToggle } from '@/features/theme-toggle';
import { ROUTES } from '@/shared/config/routes';
import { BrandMark, Card, CardContent, Skeleton } from '@/shared/ui';

/**
 * Kirish sahifasi — dizayndagi ikki ustunli tartib: chapda tushuntirish,
 * o'ngda bot suhbati ko'rinishi va kod formasi.
 */
export function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between px-6 py-6 sm:px-12">
        <Link href={ROUTES.home} aria-label="Bosh sahifa">
          <BrandMark />
        </Link>
        <ThemeToggle />
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-6 py-10 sm:px-12 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-[34px]">
            Telegram orqali kiring
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Parol yo‘q — Telegram botga o‘ting, telefon raqamingizni ulashing va
            bir martalik kodni saytga kiriting.
          </p>

          <ol className="mt-8 flex flex-col gap-4.5">
            {[
              <>
                Botga o‘ting va <b className="font-bold">Start</b> tugmasini
                bosing
              </>,
              <>Telefon raqamingizni “Share contact” orqali yuboring</>,
              <>Botdan kelgan 6 xonali kodni o‘ngdagi maydonga kiriting</>,
            ].map((step, index) => (
              <li key={index} className="flex items-start gap-3.5">
                <span className="flex size-6.5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-elevated text-xs font-bold text-icon-accent">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-sm text-text-soft">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 flex items-center gap-2 text-xs text-muted-foreground/70">
            <ShieldCheck className="size-3.5 shrink-0" />
            Hisobingiz administrator tomonidan tasdiqlangan bo‘lishi kerak
          </p>
        </div>

        <div className="flex items-center justify-center gap-6">
          <div className="hidden xl:block">
            <BotChatPreview />
          </div>

          <Card className="w-full max-w-[360px] py-0">
            <CardContent className="p-8">
              <Suspense fallback={<LoginFormSkeleton />}>
                <OtpLoginForm />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function LoginFormSkeleton() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-12 w-full rounded-lg" />
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-52" />
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="h-14 w-full rounded-lg" />
      <Skeleton className="h-12 w-full rounded-lg" />
    </div>
  );
}
