/** Ilova marshrutlari — string literal'lar kod bo'ylab tarqalmasligi uchun. */
export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  products: '/products',
  productNew: '/products/new',
  generations: '/generations',
  generationNew: '/generations/new',
  styles: '/styles',
  categories: '/categories',
  publishJobs: '/publish-jobs',
  pricing: '/pricing',
  adminUsers: '/admin/users',
  adminPermissions: '/admin/permissions',
  profile: '/profile',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
