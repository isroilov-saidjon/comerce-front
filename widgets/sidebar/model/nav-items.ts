import {
  Calculator,
  FolderTree,
  LayoutDashboard,
  Package,
  Palette,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';

import { PERMISSIONS } from '@/entities/user';
import { ROUTES } from '@/shared/config/routes';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Bo'sh — hamma ko'radi. Aks holda: kamida bittasi bo'lsa ko'rinadi (OR). */
  permissions?: readonly string[];
  /** Sahifa hali yozilmagan — havola ko'rinadi, lekin "tez orada" belgisi bilan. */
  soon?: boolean;
}

export interface NavGroup {
  title: string | null;
  items: NavItem[];
}

/**
 * Navigatsiya — permission kodlari backend `@RequirePermission(...)` bilan
 * mos. Ruxsati yo'q bo'lim umuman ko'rsatilmaydi (PRD 6-bo'lim).
 */
export const NAV_GROUPS: readonly NavGroup[] = [
  {
    title: null,
    items: [
      {
        href: ROUTES.dashboard,
        label: 'Boshqaruv paneli',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: 'Ishlab chiqarish',
    items: [
      {
        href: ROUTES.products,
        label: 'Mahsulotlar',
        icon: Package,
        permissions: [PERMISSIONS.PRODUCT_VIEW],
        soon: true,
      },
      {
        href: ROUTES.generations,
        label: 'Generatsiyalar',
        icon: Sparkles,
        permissions: [PERMISSIONS.GENERATION_RUN],
      },
      {
        href: ROUTES.publishJobs,
        label: 'Uzum’ga chop etish',
        icon: Send,
        permissions: [PERMISSIONS.UZUM_PUBLISH],
        soon: true,
      },
      {
        // Ruxsat talab qilmaydi — kalkulyator hech qanday ma'lumot olmaydi.
        href: ROUTES.pricing,
        label: 'Narx kalkulyatori',
        icon: Calculator,
      },
    ],
  },
  {
    title: 'Katalog',
    items: [
      {
        href: ROUTES.styles,
        label: 'Stil kutubxonasi',
        icon: Palette,
        permissions: [PERMISSIONS.STYLES_MANAGE, PERMISSIONS.CATALOG_VIEW],
        soon: true,
      },
      {
        href: ROUTES.categories,
        label: 'Kategoriyalar',
        icon: FolderTree,
        permissions: [PERMISSIONS.CATEGORIES_MANAGE, PERMISSIONS.CATALOG_VIEW],
        soon: true,
      },
    ],
  },
  {
    title: 'Administratsiya',
    items: [
      {
        href: ROUTES.adminUsers,
        label: 'Foydalanuvchilar',
        icon: Users,
        permissions: [PERMISSIONS.USERS_MANAGE],
        soon: true,
      },
      {
        href: ROUTES.adminPermissions,
        label: 'Ruxsatlar',
        icon: ShieldCheck,
        permissions: [PERMISSIONS.PERMISSIONS_MANAGE],
        soon: true,
      },
    ],
  },
];
