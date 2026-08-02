'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  DEFAULT_GENERATION_SETTINGS,
  type ContentLanguage,
  type ImageAspectRatio,
  type ImageFormat,
  type ProductFidelity,
} from '@/entities/generation';
import { createGenerationSchema, productImageSchema } from './schema';

export const WIZARD_STEPS = [
  { key: 'product', title: 'Mahsulot', hint: 'Rasm va tavsif' },
  { key: 'style', title: 'Uslub', hint: 'Kategoriya va referens' },
  { key: 'settings', title: 'Sozlamalar', hint: 'Variantlar va format' },
] as const;

export type WizardStepKey = (typeof WIZARD_STEPS)[number]['key'];

export interface WizardState {
  file: File | null;
  previewUrl: string | null;
  categoryId: string | null;
  styleReferenceId: string | null;
  imageCount: number;
  format: ImageFormat;
  aspectRatio: ImageAspectRatio;
  language: ContentLanguage;
  fidelity: ProductFidelity;
  description: string;
  ctaText: string;
}

const INITIAL: WizardState = {
  file: null,
  previewUrl: null,
  categoryId: null,
  styleReferenceId: null,
  imageCount: DEFAULT_GENERATION_SETTINGS.imageCount,
  format: DEFAULT_GENERATION_SETTINGS.format,
  aspectRatio: DEFAULT_GENERATION_SETTINGS.aspectRatio,
  language: DEFAULT_GENERATION_SETTINGS.language,
  fidelity: DEFAULT_GENERATION_SETTINGS.fidelity,
  description: '',
  ctaText: '',
};

export function useGenerationWizard() {
  const [state, setState] = useState<WizardState>(INITIAL);
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Ko'rish uchun yaratilgan blob havolalari bo'shatilishi kerak.
  const previewUrlRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    [],
  );

  const patch = useCallback((changes: Partial<WizardState>) => {
    setState((previous) => ({ ...previous, ...changes }));
  }, []);

  const setFile = useCallback((file: File | null) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }

    const previewUrl = file ? URL.createObjectURL(file) : null;
    previewUrlRef.current = previewUrl;

    setState((previous) => ({ ...previous, file, previewUrl }));
    setErrors((previous) => ({ ...previous, image: '' }));
  }, []);

  /** Kategoriya almashsa, boshqa kategoriyaning stili tanlangan qolmaydi. */
  const setCategory = useCallback((categoryId: string) => {
    setState((previous) =>
      previous.categoryId === categoryId
        ? previous
        : { ...previous, categoryId, styleReferenceId: null },
    );
    setErrors((previous) => ({ ...previous, categoryId: '' }));
  }, []);

  const validateStep = useCallback(
    (key: WizardStepKey): boolean => {
      if (key === 'product') {
        const parsed = productImageSchema.safeParse(state.file);

        if (!parsed.success) {
          setErrors({ image: parsed.error.issues[0]?.message ?? '' });
          return false;
        }

        setErrors({});
        return true;
      }

      if (key === 'style') {
        if (!state.categoryId) {
          setErrors({ categoryId: 'Kategoriya tanlang' });
          return false;
        }

        setErrors({});
        return true;
      }

      return true;
    },
    [state.file, state.categoryId],
  );

  const goNext = useCallback(() => {
    const current = WIZARD_STEPS[stepIndex];

    if (!current || !validateStep(current.key)) return;

    setStepIndex((index) => Math.min(index + 1, WIZARD_STEPS.length - 1));
  }, [stepIndex, validateStep]);

  const goBack = useCallback(() => {
    setStepIndex((index) => Math.max(index - 1, 0));
  }, []);

  /** Yakuniy tekshiruv — backend DTO'si bilan bir xil qoidalar bo'yicha. */
  const validateAll = useCallback(() => {
    const parsed = createGenerationSchema.safeParse({
      image: state.file,
      categoryId: state.categoryId ?? '',
      styleReferenceId: state.styleReferenceId ?? undefined,
      imageCount: state.imageCount,
      format: state.format,
      aspectRatio: state.aspectRatio,
      language: state.language,
      fidelity: state.fidelity,
      description: state.description.trim() || undefined,
      ctaText: state.ctaText.trim() || undefined,
    });

    return parsed;
  }, [state]);

  return {
    state,
    patch,
    setFile,
    setCategory,
    errors,
    setErrors,
    stepIndex,
    step: WIZARD_STEPS[stepIndex],
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === WIZARD_STEPS.length - 1,
    goNext,
    goBack,
    validateAll,
  };
}
