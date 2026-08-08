'use client';

import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { useSession } from '@/entities/session';
import { displayName } from '@/entities/user';
import { LogoutButton } from '@/features/auth-logout';
import { cn } from '@/shared/lib/cn';
import { BrandMark, Button, Separator, UserAvatar } from '@/shared/ui';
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
        'flex h-full flex-col gap-1 border-r border-sidebar-border bg-sidebar px-4 py-6 text-sidebar-foreground',
        collapsed ? 'w-[72px] px-3' : 'w-60',
      )}
    >
      <div
        className={cn(
          'flex items-center px-2 pb-6',
          collapsed && 'justify-center px-0',
        )}
      >
        <BrandMark size="sm" showName={!collapsed} />
        {onToggleCollapsed && !collapsed ? (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleCollapsed}
            aria-label="Panelni yig‘ish"
            className="ml-auto hidden text-muted-foreground lg:inline-flex"
          >
            <PanelLeftClose />
          </Button>
        ) : null}
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {groups.map((group, index) => (
          <div key={group.title ?? `group-${index}`} className="flex flex-col gap-1">
            {index > 0 ? <Separator className="my-3" /> : null}
            {group.title && !collapsed ? (
              <p className="px-3 pb-1 text-2xs font-bold tracking-wider text-muted-foreground/70 uppercase">
                {group.title}
              </p>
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
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onToggleCollapsed}
          aria-label="Panelni ochish"
          className="mx-auto mb-1 hidden text-muted-foreground lg:inline-flex"
        >
          <PanelLeftOpen />
        </Button>
      ) : null}

      <div
        className={cn(
          'mt-2 flex shrink-0 items-center gap-2.5 rounded-lg p-2',
          collapsed && 'flex-col gap-1 p-0',
        )}
      >
        <UserAvatar
          name={user ? displayName(user) : null}
          size="default"
        />
        {collapsed ? null : (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">
              {user ? displayName(user) : '—'}
            </p>
            <p className="truncate text-2xs text-muted-foreground/70">
              {user?.telegramUsername
                ? `@${user.telegramUsername}`
                : (user?.telegramId ?? '')}
            </p>
          </div>
        )}
        <LogoutButton showLabel={false} />
      </div>
    </aside>
  );
}
