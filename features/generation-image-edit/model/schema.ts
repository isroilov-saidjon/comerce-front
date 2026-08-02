import { z } from 'zod';

import { findNumericClaim } from '@/entities/generation';

export const EDIT_PROMPT_MIN = 3;
export const EDIT_PROMPT_MAX = 500;

/**
 * Backend `EditGenerationImageDto` bilan bir xil qoidalar:
 * 3–500 belgi va raqamli da'vo taqiqi (narx/foiz/muddat rasmga chizilmaydi).
 */
export const editPromptSchema = z
  .string()
  .trim()
  .min(EDIT_PROMPT_MIN, `Kamida ${EDIT_PROMPT_MIN} belgi yozing`)
  .max(EDIT_PROMPT_MAX, `Ko‘pi bilan ${EDIT_PROMPT_MAX} belgi`)
  .superRefine((value, ctx) => {
    const claim = findNumericClaim(value);

    if (claim) {
      ctx.addIssue({
        code: 'custom',
        message: `Ko‘rsatmada raqamli ma’lumot bo‘lishi mumkin emas (topildi: "${claim}").`,
      });
    }
  });
