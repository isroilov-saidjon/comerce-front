'use client';

import { LogOut } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui';
import { useLogout } from '../model/use-logout';

export function LogoutButton({
  className,
  label = 'Chiqish',
  showLabel = true,
}: {
  className?: string;
  label?: string;
  showLabel?: boolean;
}) {
  const { logout, isLoading } = useLogout();

  return (
    <Button
      variant="ghost"
      size={showLabel ? 'sm' : 'icon-sm'}
      onClick={() => void logout()}
      loading={isLoading}
      title={label}
      aria-label={label}
      className={cn(
        'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
        className,
      )}
    >
      {isLoading ? null : <LogOut />}
      {showLabel ? <span>{label}</span> : null}
    </Button>
  );
}
