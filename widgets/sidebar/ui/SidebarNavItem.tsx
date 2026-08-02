'use client';

import Link from 'next/link';

import { cn } from '@/shared/lib/cn';
import type { NavItem } from '../model/nav-items';

export function SidebarNavItem({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      title={collapsed ? item.label : undefined}
      className={cn(
        'group relative flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors',
        collapsed && 'justify-center px-0',
        active
          ? 'bg-blue-50 text-blue-700'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
      )}
    >
      {active ? (
        <span className="absolute top-1/2 left-0 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-blue-600" />
      ) : null}

      <Icon
        className={cn(
          'size-[18px] shrink-0',
          active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600',
        )}
      />

      {collapsed ? null : (
        <>
          <span className="truncate">{item.label}</span>
          {item.soon ? (
            <span className="ml-auto shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
              tez orada
            </span>
          ) : null}
        </>
      )}
    </Link>
  );
}
