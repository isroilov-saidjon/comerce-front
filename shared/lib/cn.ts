import clsx, { type ClassValue } from 'clsx';

/** Shartli Tailwind klasslarini birlashtirish. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
