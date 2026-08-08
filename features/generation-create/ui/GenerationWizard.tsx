'use client';

import { ArrowLeft, ArrowRight, Check, OctagonX, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { useCreateGenerationRequestMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
} from '@/shared/ui';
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

      <Card className="py-5 sm:py-6">
        <CardContent className="px-5 sm:px-6">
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
        </CardContent>
      </Card>

      {submitError ? (
        <Alert variant="destructive">
          <OctagonX />
          <AlertDescription>{submitError}</AlertDescription>
        </Alert>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={wizard.goBack}
          disabled={wizard.isFirstStep || isLoading}
        >
          <ArrowLeft />
          Orqaga
        </Button>

        {wizard.isLastStep ? (
          <Button onClick={() => void handleSubmit()} loading={isLoading}>
            {isLoading ? null : <Sparkles />}
            Generatsiyani boshlash
          </Button>
        ) : (
          <Button onClick={wizard.goNext}>
            Keyingisi
            <ArrowRight />
          </Button>
        )}
      </div>
    </div>
  );
}

/**
 * Gorizontal stepper — dizaynda doira + yonida sarlavha, orasida chiziq.
 * Faol qadam gradient doira oladi, o'tilganlar belgi (✓) bilan.
 */
function StepIndicator({ current }: { current: number }) {
  return (
    <ol className="flex items-center">
      {WIZARD_STEPS.map((step, index) => {
        const done = index < current;
        const active = index === current;

        return (
          <li key={step.key} className="flex min-w-0 items-center">
            <span
              className={cn(
                'flex items-center gap-2.5 text-sm font-bold transition-colors',
                active ? 'text-foreground' : 'text-muted-foreground/70',
              )}
            >
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full border text-2xs transition-colors',
                  active
                    ? 'bg-brand border-transparent text-white'
                    : 'border-border-strong bg-elevated',
                )}
              >
                {done ? (
                  <Check className="size-3" strokeWidth={3} />
                ) : (
                  index + 1
                )}
              </span>
              <span className="hidden truncate sm:inline" title={step.hint}>
                {step.title}
              </span>
            </span>

            {index < WIZARD_STEPS.length - 1 ? (
              <span
                className={cn(
                  'mx-2 h-px w-8 shrink-0 transition-colors sm:w-16',
                  done ? 'bg-border-strong' : 'bg-border',
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
