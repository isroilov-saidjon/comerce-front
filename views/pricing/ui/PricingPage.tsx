'use client';

import { PriceCalculator } from '@/features/pricing-calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui';

export function PricingPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">
          Narx kalkulyatori
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Uzum ushlanmalarini hisobga olib, kerakli sotuv narxini topish.
        </p>
      </div>

      <PriceCalculator />

      <Card className="gap-4 py-5">
        <CardHeader className="px-5">
          <CardTitle className="text-sm">Hisob qanday ishlaydi</CardTitle>
        </CardHeader>

        <CardContent className="px-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Komissiya, marketing, soliq/bank va prochi xarajatlar{' '}
            <b className="text-foreground">sotuv narxining o‘zidan</b> ushlanadi
            — tannarx ustiga qo‘shilmaydi. Shuning uchun ularni oddiy qo‘shish
            bilan hisoblab bo‘lmaydi:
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

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Ikkala yo‘nalish bitta tenglamaning ikki tomoni — shuning uchun
            birining natijasini ikkinchisiga qo‘ysangiz, boshlang‘ich qiymat
            qaytadi.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function Formula({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg bg-muted px-4 py-3">
      <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        {title}
      </p>
      <p className="mt-1 overflow-x-auto font-mono text-sm whitespace-nowrap">
        {body}
      </p>
    </div>
  );
}
