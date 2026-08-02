import {
  CONTENT_LANGUAGE,
  IMAGE_ASPECT_RATIO,
  IMAGE_FORMAT,
  PRODUCT_FIDELITY,
  type ContentLanguage,
  type ImageAspectRatio,
  type ImageFormat,
  type ProductFidelity,
} from './types';

/**
 * Sozlama variantlari — backend enum'lari uchun ko'rinadigan nomlar.
 * Backend default'lari izohda ko'rsatilgan.
 */

export const IMAGE_COUNT_MIN = 1;
/** Backend `GENERATION_MAX_IMAGES` (default 10) — DTO'da ham `@Max(10)`. */
export const IMAGE_COUNT_MAX = 10;

export const CTA_TEXT_MAX = 60;
export const DESCRIPTION_MAX = 1000;

/** Backend `UPLOAD_MAX_BYTES` default qiymati. */
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

export const ACCEPTED_IMAGE_MIME = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const;

export const ASPECT_RATIO_OPTIONS: {
  value: ImageAspectRatio;
  label: string;
  /** CSS `aspect-ratio` qiymati — ko'rish uchun. */
  ratio: string;
}[] = [
  { value: IMAGE_ASPECT_RATIO.RATIO_1_1, label: '1:1 — kvadrat', ratio: '1 / 1' },
  { value: IMAGE_ASPECT_RATIO.RATIO_3_4, label: '3:4 — vertikal', ratio: '3 / 4' },
  { value: IMAGE_ASPECT_RATIO.RATIO_4_3, label: '4:3 — gorizontal', ratio: '4 / 3' },
  { value: IMAGE_ASPECT_RATIO.RATIO_9_16, label: '9:16 — story', ratio: '9 / 16' },
  { value: IMAGE_ASPECT_RATIO.RATIO_16_9, label: '16:9 — keng', ratio: '16 / 9' },
];

export const ASPECT_RATIO_CSS: Record<ImageAspectRatio, string> =
  Object.fromEntries(
    ASPECT_RATIO_OPTIONS.map((option) => [option.value, option.ratio]),
  ) as Record<ImageAspectRatio, string>;

export const FORMAT_OPTIONS: { value: ImageFormat; label: string }[] = [
  { value: IMAGE_FORMAT.PNG, label: 'PNG — eng yuqori sifat' },
  { value: IMAGE_FORMAT.JPEG, label: 'JPEG — kichik hajm' },
  { value: IMAGE_FORMAT.WEBP, label: 'WebP — muvozanatli' },
];

export const LANGUAGE_OPTIONS: { value: ContentLanguage; label: string }[] = [
  { value: CONTENT_LANGUAGE.UZ, label: 'O‘zbekcha' },
  { value: CONTENT_LANGUAGE.RU, label: 'Ruscha' },
  { value: CONTENT_LANGUAGE.EN, label: 'Inglizcha' },
];

export const FIDELITY_OPTIONS: {
  value: ProductFidelity;
  label: string;
  description: string;
}[] = [
  {
    value: PRODUCT_FIDELITY.ADAPTIVE,
    label: 'Moslashuvchan',
    description:
      'Model mahsulotni referens uslubga moslab qayta talqin qila oladi.',
  },
  {
    value: PRODUCT_FIDELITY.STRICT,
    label: 'Qat’iy',
    description: 'Mahsulot aynan saqlanadi, faqat fon va yorug‘lik o‘zgaradi.',
  },
];

/** Backend default qiymatlari (`CreateGenerationRequestDto`). */
export const DEFAULT_GENERATION_SETTINGS = {
  imageCount: 4,
  format: IMAGE_FORMAT.PNG,
  aspectRatio: IMAGE_ASPECT_RATIO.RATIO_1_1,
  language: CONTENT_LANGUAGE.UZ,
  fidelity: PRODUCT_FIDELITY.ADAPTIVE,
} as const;
