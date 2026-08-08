'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui';

const OPTIONS = [
  { value: 'light', label: 'Yorug‘', icon: Sun },
  { value: 'dark', label: 'Qorong‘i', icon: Moon },
  { value: 'system', label: 'Tizim', icon: Monitor },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Mavzuni almashtirish">
          {/* Ikkala ikonka ham render qilinadi va `dark:` bilan almashtiriladi
              — server'da amaldagi mavzu noma'lum, shu yo'l hydration'ni
              buzmaydi. */}
          <Sun className="dark:hidden" />
          <Moon className="hidden dark:block" />
        </Button>
      </DropdownMenuTrigger>
      {/* Menyu faqat foydalanuvchi bosgach ochiladi — bu paytda `theme`
          allaqachon klientda aniq. */}
      <DropdownMenuContent align="end">
        {OPTIONS.map(({ value, label, icon: Icon }) => (
          <DropdownMenuItem
            key={value}
            onSelect={() => {
              setTheme(value);
            }}
            data-active={theme === value}
            className="data-[active=true]:text-primary"
          >
            <Icon />
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
