import { LANDING_SECTIONS } from '@/shared/config/routes';
import { cn } from '@/shared/lib/cn';

const STEPS = [
  {
    title: 'Ma’lumot kiritish',
    text: 'Mahsulot nomi va asosiy ma’lumotlarini kiriting yoki mavjudini tanlang.',
  },
  {
    title: 'Kategoriya va stil',
    text: 'Kategoriya tanlang, mos stil kutubxonasidan referens dizaynni belgilang.',
  },
  {
    title: 'AI generatsiya qiladi',
    text: '15-30 soniya ichida marketplace uchun tayyor kartochka rasmi yaratiladi.',
  },
  {
    title: 'Tasdiqlab chiqarish',
    text: 'Ko‘rib chiqasiz, tasdiqlaysiz — Comerce Uzum Seller‘ga avtomatik joylaydi.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id={LANDING_SECTIONS.howItWorks.slice(1)}
      className="scroll-mt-20 border-t border-border bg-surface-2"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-[34px] font-bold tracking-tight sm:text-[40px]">
            To‘rt qadamda kartochkadan Uzum‘gacha
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Har bosqichda siz nazoratdasiz — AI faqat tayyorlaydi va
            ko‘rsatadi.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;

            return (
              <li
                key={step.title}
                className={cn(
                  'rounded-xl border p-7',
                  isLast
                    ? 'border-border-accent bg-primary/10'
                    : 'border-border-strong bg-elevated',
                )}
              >
                <span
                  className={cn(
                    'mb-5 block font-display text-[36px] leading-none font-extrabold',
                    isLast ? 'text-primary' : 'text-num-muted',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2.5 text-base font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
