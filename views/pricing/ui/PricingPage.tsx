'use client';

import { PriceCalculator } from '@/features/pricing-calculator';

export function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          Narx kalkulyatori
        </h2>
        <p className="mt-0.5 text-[13.5px] text-slate-500">
          Uzum ushlanmalarini hisobga olib, kerakli sotuv narxini topish.
        </p>
      </div>

      <PriceCalculator />

      <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80">
        <h3 className="text-[14px] font-semibold text-slate-900">
          Hisob qanday ishlaydi
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
          Komissiya, marketing, soliq/bank va prochi xarajatlar{' '}
          <b>sotuv narxining o‘zidan</b> ushlanadi — tannarx ustiga qo‘shilmaydi.
          Shuning uchun ularni oddiy qo‘shish bilan hisoblab bo‘lmaydi:
        </p>

        <div className="mt-3 space-y-2">
          <Formula
            title="Sotuv narxini topish"
            body="Sotuv = (tannarx + foyda + upakovka + logistika) ÷ (1 − jami foiz)"
          />
          <Formula
            title="Tannarxni topish (teskari)"
            body="Tannarx = sotuv × (1 − jami foiz) − foyda − upakovka − logistika"
          />
        </div>

        <p className="mt-3 text-[12.5px] leading-relaxed text-slate-500">
          Ikkala yo‘nalish bitta tenglamaning ikki tomoni — shuning uchun
          birining natijasini ikkinchisiga qo‘ysangiz, boshlang‘ich qiymat
          qaytadi.
        </p>
      </section>
    </div>
  );
}

function Formula({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl bg-slate-50 px-4 py-3">
      <p className="text-[12px] font-semibold tracking-wider text-slate-400 uppercase">
        {title}
      </p>
      <p className="mt-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-slate-700">
        {body}
      </p>
    </div>
  );
}
