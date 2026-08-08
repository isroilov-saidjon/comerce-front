'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { GenerationWizard } from '@/features/generation-create';
import { ROUTES } from '@/shared/config/routes';
import { Button } from '@/shared/ui';

export function GenerationNewPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href={ROUTES.generations}>
          <ArrowLeft />
          Generatsiyalar
        </Link>
      </Button>

      <GenerationWizard />
    </div>
  );
}
