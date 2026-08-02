'use client';

import { ShieldCheck } from 'lucide-react';
import { Suspense } from 'react';

import { OtpLoginForm } from '@/features/auth-otp-login';
import { Skeleton } from '@/shared/ui';

export function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 text-center">
          <span className="mx-auto mb-4 flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-blue-700 text-lg font-bold text-white">
            C
          </span>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            CoMerce’ga kirish
          </h1>
          <p className="mt-1.5 text-[13px] text-slate-500">
            Parol yo‘q — kirish Telegram bot orqali bir martalik kod bilan.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200/80 shadow-sm shadow-slate-900/[0.03]">
          <Suspense fallback={<LoginFormSkeleton />}>
            <OtpLoginForm />
          </Suspense>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-[12px] text-slate-400">
          <ShieldCheck className="size-3.5" />
          Hisobingiz administrator tomonidan tasdiqlangan bo‘lishi kerak
        </p>
      </div>
    </div>
  );
}

function LoginFormSkeleton() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-52" />
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="h-14 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}
