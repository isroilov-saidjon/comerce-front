import { cn } from '@/shared/lib/cn';

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);

  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('') || '?';
}

export function Avatar({
  name,
  className,
}: {
  name: string | null | undefined;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-full',
        'bg-linear-to-br from-blue-500 to-blue-700 text-[13px] font-semibold text-white',
        className,
      )}
    >
      {initials(name ?? '')}
    </span>
  );
}
