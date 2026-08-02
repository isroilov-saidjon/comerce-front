'use client';

import { LogOut } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { Spinner } from '@/shared/ui';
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
    <button
      type="button"
      onClick={() => void logout()}
      disabled={isLoading}
      title={label}
      aria-label={label}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium',
        'text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600',
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
    >
      {isLoading ? (
        <Spinner className="size-4" />
      ) : (
        <LogOut className="size-4 shrink-0" />
      )}
      {showLabel ? <span>{label}</span> : null}
    </button>
  );
}
