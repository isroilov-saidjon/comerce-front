'use client';

import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { useSession } from '@/entities/session';
import { displayName } from '@/entities/user';
import { LogoutButton } from '@/features/auth-logout';
import { cn } from '@/shared/lib/cn';
import { Avatar } from '@/shared/ui';
import { useVisibleNav } from '../model/use-visible-nav';
import { SidebarNavItem } from './SidebarNavItem';

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({
  collapsed = false,
  onToggleCollapsed,
  onNavigate,
}: {
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? '';
  const groups = useVisibleNav();
  const { user } = useSession();

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-slate-200 bg-white',
        collapsed ? 'w-[68px]' : 'w-64',
      )}
    >
      <div
        className={cn(
          'flex h-16 shrink-0 items-center gap-2.5 border-b border-slate-100 px-4',
          collapsed && 'justify-center px-0',
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-blue-700 text-sm font-bold text-white">
          C
        </span>
        {collapsed ? null : (
          <span className="text-[15px] font-semibold tracking-tight text-slate-900">
            CoMerce
          </span>
        )}
        {onToggleCollapsed && !collapsed ? (
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label="Panelni yig‘ish"
            className="ml-auto hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 lg:block"
          >
            <PanelLeftClose className="size-[18px]" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groups.map((group, index) => (
          <div key={group.title ?? `group-${index}`} className="space-y-1">
            {group.title && !collapsed ? (
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {group.title}
              </p>
            ) : null}
            {group.title && collapsed ? (
              <div className="mx-auto my-3 h-px w-6 bg-slate-200" />
            ) : null}
            {group.items.map((item) => (
              <SidebarNavItem
                key={item.href}
                item={item}
                active={isActive(pathname, item.href)}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      {onToggleCollapsed && collapsed ? (
        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label="Panelni ochish"
          className="mx-auto mb-2 hidden rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 lg:block"
        >
          <PanelLeftOpen className="size-[18px]" />
        </button>
      ) : null}

      <div
        className={cn(
          'shrink-0 border-t border-slate-100 p-3',
          collapsed && 'flex flex-col items-center gap-1',
        )}
      >
        {collapsed ? (
          <>
            <Avatar name={user ? displayName(user) : null} className="size-8" />
            <LogoutButton showLabel={false} />
          </>
        ) : (
          <div className="flex items-center gap-2.5">
            <Avatar name={user ? displayName(user) : null} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium text-slate-900">
                {user ? displayName(user) : '—'}
              </p>
              <p className="truncate text-[12px] text-slate-500">
                {user?.telegramUsername
                  ? `@${user.telegramUsername}`
                  : (user?.telegramId ?? '')}
              </p>
            </div>
            <LogoutButton showLabel={false} />
          </div>
        )}
      </div>
    </aside>
  );
}
