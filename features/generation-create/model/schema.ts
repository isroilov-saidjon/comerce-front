import { z } from 'zod';

import {
  ACCEPTED_IMAGE_MIME,
  CONTENT_LANGUAGE,
  CTA_TEXT_MAX,
  DESCRIPTION_MAX,
  IMAGE_ASPECT_RATIO,
  IMAGE_COUNT_MAX,
  IMAGE_COUNT_MIN,
  IMAGE_FORMAT,
  MAX_UPLOAD_BYTES,
  PRODUCT_FIDELITY,
  findNumericClaim,
} from '@/entities/generation';

const acceptedMimes: readonly string[] = ACCEPTED_IMAGE_MIME;

export const productImageSchema = z
  .instanceof(File, { message: 'Mahsulot rasmini yuklang' })
  .refine((file) => acceptedMimes.includes(file.type), {
    message: 'Faqat PNG, JPEG yoki WebP rasm yuklash mumkin',
  })
  .refine((file) => file.size <= MAX_UPLOAD_BYTES, {
    message: `Rasm hajmi ${Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB dan oshmasligi kerak`,
  });

export const ctaTextSchema = z
  .string()
  .trim()
  .min(1, 'CTA matni bo‘sh bo‘lmasligi kerak')
  .max(CTA_TEXT_MAX, `Ko‘pi bilan ${CTA_TEXT_MAX} belgi`)
  .superRefine((value, ctx) => {
    const claim = findNumericClaim(value);

    if (claim) {
      ctx.addIssue({
        code: 'custom',
        message:
          `CTA matnida raqamli ma’lumot bo‘lishi mumkin emas (topildi: "${claim}"). ` +
          'Narx, chegirma va muddat rasmga chizilmaydi.',
      });
    }
  });

/** Backend `CreateGenerationRequestDto` bilan bir xil qoidalar. */
export const createGenerationSchema = z.object({
  image: productImageSchema,
  categoryId: z.uuid('Kategoriya tanlang'),
  styleReferenceId: z.uuid().optional(),
  imageCount: z
    .number()
    .int()
    .min(IMAGE_COUNT_MIN, `Kamida ${IMAGE_COUNT_MIN} ta variant`)
    .max(IMAGE_COUNT_MAX, `Ko‘pi bilan ${IMAGE_COUNT_MAX} ta variant`),
  format: z.enum(IMAGE_FORMAT),
  aspectRatio: z.enum(IMAGE_ASPECT_RATIO),
  language: z.enum(CONTENT_LANGUAGE),
  fidelity: z.enum(PRODUCT_FIDELITY),
  description: z
    .string()
    .trim()
    .max(DESCRIPTION_MAX, `Ko‘pi bilan ${DESCRIPTION_MAX} belgi`)
    .optional(),
  ctaText: ctaTextSchema.optional(),
});

export type CreateGenerationValues = z.infer<typeof createGenerationSchema>;

/** Maydon nomi → birinchi xato matni. */
export function collectFieldErrors(
  error: z.ZodError,
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? '');

    if (field && !result[field]) {
      result[field] = issue.message;
    }
  }

  return result;
}
