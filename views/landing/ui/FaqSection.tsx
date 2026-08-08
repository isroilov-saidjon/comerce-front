import { LANDING_SECTIONS } from '@/shared/config/routes';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui';

const FAQ = [
  {
    q: 'AI mening o‘rnimga narx yoki e’lonni o‘zi chop etadimi?',
    a: 'Yo‘q. AI faqat tayyorlaydi va ko‘rsatadi — narx belgilash, tahrirlash yoki chop etish faqat sizning aniq tasdig‘ingiz bilan amalga oshadi.',
  },
  {
    q: 'Uzum Seller tokenim qanday saqlanadi?',
    a: 'Token faqat backend tomonida, shifrlangan holda saqlanadi. U hech qachon brauzerga yuborilmaydi va interfeysda ko‘rinmaydi.',
  },
  {
    q: 'Generatsiya qancha vaqt oladi?',
    a: 'Odatda 15-30 soniya. Bir nechta variant so‘ralganda har biri alohida ishlanadi, shuning uchun vaqt variant soniga qarab ortadi.',
  },
  {
    q: 'Ro‘yxatdan o‘tish uchun email kerakmi?',
    a: 'Kerak emas. Kirish faqat Telegram bot orqali — telefon raqamingizni ulashasiz va bir martalik kod olasiz.',
  },
  {
    q: 'Tarifni istalgan vaqt bekor qilsa bo‘ladimi?',
    a: 'Ha. Tarif oy oxirigacha amal qiladi va avtomatik yangilanmaydi; qolgan generatsiyalaringiz muddat tugaguncha ishlatiladi.',
  },
];

export function FaqSection() {
  return (
    <section
      id={LANDING_SECTIONS.faq.slice(1)}
      className="scroll-mt-20 border-t border-border bg-surface-2"
    >
      <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
        <h2 className="mb-12 text-center text-[32px] font-bold tracking-tight sm:text-[36px]">
          Ko‘p so‘raladigan savollar
        </h2>

        <Accordion type="single" collapsible className="flex flex-col gap-3.5">
          {FAQ.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`item-${index}`}
              className="rounded-xl border border-border-strong bg-elevated px-6 last:border-b"
            >
              <AccordionTrigger className="font-display text-base font-bold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
