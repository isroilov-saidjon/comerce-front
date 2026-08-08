'use client';

import Link from 'next/link';

import { cn } from '@/shared/lib/cn';
import { Badge } from '@/shared/ui';
import type { NavItem } from '../model/nav-items';

/**
 * Yon panel havolasi.
 *
 * Faol holat dizaynda chap chiziq bilan emas — `elevated` fon + kuchli
 * chegara va ikonkaning `iconAccent` rangi bilan ko'rsatiladi.
 */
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
        'flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm font-semibold transition-colors',
        collapsed && 'justify-center px-0',
        active
          ? 'border-border-strong bg-elevated text-foreground'
          : 'text-muted-foreground hover:bg-elevated/60 hover:text-foreground',
      )}
    >
      <Icon
        strokeWidth={1.7}
        className={cn(
          'size-[18px] shrink-0',
          active ? 'text-icon-accent' : 'text-muted-foreground/70',
        )}
      />

      {collapsed ? null : (
        <>
          <span className="truncate">{item.label}</span>
          {item.soon ? (
            <Badge variant="muted" className="ml-auto px-2 text-2xs">
              tez orada
            </Badge>
          ) : null}
        </>
      )}
    </Link>
  );
}
