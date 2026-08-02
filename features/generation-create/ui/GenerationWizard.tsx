'use client';

import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { useCreateGenerationRequestMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';
import { Alert, Button, Card } from '@/shared/ui';
import { collectFieldErrors } from '../model/schema';
import {
  WIZARD_STEPS,
  useGenerationWizard,
} from '../model/use-generation-wizard';
import { StepProduct } from './StepProduct';
import { StepSettings } from './StepSettings';
import { StepStyle } from './StepStyle';

export function GenerationWizard() {
  const router = useRouter();
  const wizard = useGenerationWizard();
  const [createRequest, { isLoading }] = useCreateGenerationRequestMutation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit() {
    setSubmitError(null);

    const parsed = wizard.validateAll();

    if (!parsed.success) {
      wizard.setErrors(collectFieldErrors(parsed.error));
      return;
    }

    try {
      const created = await createRequest(parsed.data).unwrap();

      // Natija HTTP javobida kutilmaydi — holat detal sahifasida kuzatiladi.
      router.replace(`${ROUTES.generations}/${created.id}`);
    } catch (error) {
      setSubmitError(getApiErrorMessage(error as never));
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <StepIndicator current={wizard.stepIndex} />

      <Card className="p-5 sm:p-6">
        {wizard.step?.key === 'product' ? (
          <StepProduct
            state={wizard.state}
            errors={wizard.errors}
            onFileSelect={wizard.setFile}
            onChange={wizard.patch}
          />
        ) : null}

        {wizard.step?.key === 'style' ? (
          <StepStyle
            state={wizard.state}
            errors={wizard.errors}
            onCategorySelect={wizard.setCategory}
            onChange={wizard.patch}
          />
        ) : null}

        {wizard.step?.key === 'settings' ? (
          <StepSettings
            state={wizard.state}
            errors={wizard.errors}
            onChange={wizard.patch}
          />
        ) : null}
      </Card>

      {submitError ? <Alert tone="error">{submitError}</Alert> : null}

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={wizard.goBack}
          disabled={wizard.isFirstStep || isLoading}
          icon={<ArrowLeft className="size-4" />}
        >
          Orqaga
        </Button>

        {wizard.isLastStep ? (
          <Button
            onClick={() => void handleSubmit()}
            loading={isLoading}
            icon={<Sparkles className="size-4" />}
          >
            Generatsiyani boshlash
          </Button>
        ) : (
          <Button onClick={wizard.goNext}>
            Keyingisi
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

function StepIndicator({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2">
      {WIZARD_STEPS.map((step, index) => {
        const done = index < current;
        const active = index === current;

        return (
          <li key={step.key} className="flex min-w-0 flex-1 items-center gap-2">
            <span
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-colors',
                done && 'bg-emerald-500 text-white',
                active && 'bg-blue-600 text-white',
                !done && !active && 'bg-slate-200 text-slate-500',
              )}
            >
              {done ? <Check className="size-3.5" strokeWidth={3} /> : index + 1}
            </span>

            <span className="hidden min-w-0 sm:block">
              <span
                className={cn(
                  'block truncate text-[13px] font-medium',
                  active ? 'text-slate-900' : 'text-slate-500',
                )}
              >
                {step.title}
              </span>
              <span className="block truncate text-[12px] text-slate-400">
                {step.hint}
              </span>
            </span>

            {index < WIZARD_STEPS.length - 1 ? (
              <span
                className={cn(
                  'ml-1 h-px flex-1 transition-colors',
                  done ? 'bg-emerald-300' : 'bg-slate-200',
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
