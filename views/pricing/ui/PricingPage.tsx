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
        <p className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-center font-mono text-[13px] text-slate-700">
          Sotuv = (tannarx + foyda + upakovka + logistika) ÷ (1 − jami foiz)
        </p>
      </section>
    </div>
  );
}
