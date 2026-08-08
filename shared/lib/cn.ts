import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Shartli Tailwind klasslarini birlashtirish.
 *
 * `twMerge` qarama-qarshi utility'larni (masalan `px-4` + `px-6`) oxirgisi
 * foydasiga hal qiladi — shadcn komponentlarida `className` orqali uslubni
 * ustidan yozish shu tufayli ishlaydi.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
