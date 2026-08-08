import { cn } from '@/shared/lib/cn';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);

  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('') || '?';
}

/**
 * Foydalanuvchi avatari — rasm bo'lmasa ism bosh harflari brend gradienti
 * ustida ko'rsatiladi.
 */
export function UserAvatar({
  name,
  src,
  size = 'lg',
  className,
}: {
  name: string | null | undefined;
  src?: string | null;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}) {
  const label = name ?? '';

  return (
    <Avatar size={size} className={className}>
      {src ? <AvatarImage src={src} alt={label} /> : null}
      <AvatarFallback
        className={cn(
          'bg-linear-to-br from-primary to-secondary font-semibold',
          'text-primary-foreground',
        )}
      >
        {initials(label)}
      </AvatarFallback>
    </Avatar>
  );
}
