import { cn } from '@/shared/lib/cn';

/**
 * Comerce logotipi — gradient kvadrat + nom.
 *
 * Dizaynda har bir ekranda takrorlanadi (header, sidebar, footer, login),
 * faqat o'lchami o'zgaradi.
 */
export function BrandMark({
  size = 'md',
  showName = true,
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  className?: string;
}) {
  const box = {
    sm: 'size-7 rounded-lg text-sm',
    md: 'size-8 rounded-lg text-sm',
    lg: 'size-11 rounded-xl text-lg',
  }[size];

  const name = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
  }[size];

  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        aria-hidden
        className={cn(
          'bg-brand flex shrink-0 items-center justify-center font-display font-extrabold text-white',
          box,
        )}
      >
        C
      </span>
      {showName ? (
        <span className={cn('font-display font-bold tracking-tight', name)}>
          Comerce
        </span>
      ) : null}
    </span>
  );
}
