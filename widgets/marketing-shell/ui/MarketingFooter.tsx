import { LANDING_SECTIONS } from '@/shared/config/routes';
import { BrandMark } from '@/shared/ui';

const COLUMNS = [
  {
    title: 'Mahsulot',
    links: [
      { href: LANDING_SECTIONS.howItWorks, label: 'Qanday ishlaydi' },
      { href: LANDING_SECTIONS.tariffs, label: 'Narxlar' },
      { href: LANDING_SECTIONS.faq, label: 'FAQ' },
    ],
  },
  {
    title: 'Aloqa',
    links: [
      { href: 'https://t.me/comerce_support', label: '@comerce_support' },
      { href: 'mailto:hello@comerce.uz', label: 'hello@comerce.uz' },
      { href: 'tel:+998900000000', label: '+998 90 000 00 00' },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 px-6 py-12 sm:flex-row lg:px-8">
        <div className="max-w-70">
          <BrandMark size="sm" />
          <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground/70">
            Sotuvchilar uchun AI kartochka va Uzum marketplace platformasi.
          </p>
        </div>

        <div className="flex gap-16">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="mb-3.5 text-xs font-bold tracking-wider text-muted-foreground/70 uppercase">
                {column.title}
              </p>
              <div className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border px-6 py-5 lg:px-8">
        <p className="mx-auto max-w-6xl text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} Comerce. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}
