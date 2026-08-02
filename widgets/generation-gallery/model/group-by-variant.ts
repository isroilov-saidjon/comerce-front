import type { GenerationImage } from '@/entities/generation';

export interface VariantGroup {
  position: number;
  /** Versiyalar o'sish tartibida: v1 — asl, keyingilari tahrir natijalari. */
  versions: GenerationImage[];
}

/**
 * Rasmlarni variant bo'yicha guruhlaydi.
 *
 * Tahrirlash asl rasmni almashtirmaydi — bir xil `position` ostida yangi
 * `version` yaratiladi. Shuning uchun galereyada bitta kartochka ko'rsatiladi
 * va uning ichida versiyalar o'rtasida almashish mumkin.
 */
export function groupByVariant(images: GenerationImage[]): VariantGroup[] {
  const groups = new Map<number, GenerationImage[]>();

  for (const image of images) {
    const existing = groups.get(image.position);

    if (existing) {
      existing.push(image);
    } else {
      groups.set(image.position, [image]);
    }
  }

  return [...groups.entries()]
    .map(([position, versions]) => ({
      position,
      versions: [...versions].sort((a, b) => a.version - b.version),
    }))
    .sort((a, b) => a.position - b.position);
}
