'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { GenerationWizard } from '@/features/generation-create';
import { ROUTES } from '@/shared/config/routes';

export function GenerationNewPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <Link
        href={ROUTES.generations}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="size-4" />
        Generatsiyalar
      </Link>

      <GenerationWizard />
    </div>
  );
}
