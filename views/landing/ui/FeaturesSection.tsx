import { CircleCheck, Sparkles, Upload } from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI orqali kartochka generatsiyasi',
    text: 'Kategoriyaga mos stil kutubxonasidan tanlang — AI marketplace uchun tayyor rasm yaratadi.',
  },
  {
    icon: Upload,
    title: 'Uzum‘ga to‘g‘ridan-to‘g‘ri joylash',
    text: 'Tayyor kartochka va mahsulot ma’lumotlari Uzum Seller hisobingizga avtomatik chiqadi.',
  },
  {
    icon: CircleCheck,
    title: 'Har doim sizning tasdig‘ingiz bilan',
    text: 'AI hech qachon narx belgilamaydi yoki chop etmaydi — faqat tayyorlaydi va ko‘rsatadi.',
  },
];

export function FeaturesSection() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-3 lg:px-8">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <span className="mb-4 flex size-10 items-center justify-center rounded-lg border border-border-strong bg-elevated">
              <Icon className="size-5 text-icon-accent" strokeWidth={1.6} />
            </span>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
