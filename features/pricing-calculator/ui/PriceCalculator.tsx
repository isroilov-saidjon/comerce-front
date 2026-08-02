'use client';

import { Calculator, Info, RotateCcw } from 'lucide-react';

import { formatNumber } from '@/shared/lib/format';
import { Alert, Button, Card, CardHeader, Field, Input } from '@/shared/ui';
import {
  useCalculatorForm,
  type CalculatorForm,
} from '../model/calculator-store';
import { calculateSellPrice, totalDeductionPercent } from '../model/formula';

const MONEY_FIELDS: { key: keyof CalculatorForm; label: string }[] = [
  { key: 'cost', label: 'Tannarx' },
  { key: 'profit', label: 'Foyda' },
  { key: 'packaging', label: 'Upakovka' },
  { key: 'logistics', label: 'Logistika' },
];

const PERCENT_FIELDS: { key: keyof CalculatorForm; label: string }[] = [
  { key: 'commission', label: 'Uzum komissiya' },
  { key: 'misc', label: 'Prochi' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'tax', label: 'Nalog / Bank' },
];

function toNumber(value: string): number {
  const parsed = Number.parseFloat(value);

  return Number.isFinite(parsed) ? parsed : 0;
}

export function PriceCalculator() {
  const { form, setField, reset } = useCalculatorForm();

  const percents = {
    miscPercent: toNumber(form.misc),
    marketingPercent: toNumber(form.marketing),
    taxBankPercent: toNumber(form.tax),
    commissionPercent: toNumber(form.commission),
  };

  const totalPercent = totalDeductionPercent(percents);
  const hasCost = form.cost.trim() !== '';

  const result = hasCost
    ? calculateSellPrice({
        costSum: toNumber(form.cost),
        profitSum: toNumber(form.profit),
        packaging: toNumber(form.packaging),
        logistics: toNumber(form.logistics),
        ...percents,
      })
    : null;

  return (
    <Card>
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            <Calculator className="size-4 text-blue-600" />
            Tezkor kalkulyator
          </span>
        }
        description="Tannarx va foydani so‘mda kiriting — sotuv narxi darhol hisoblanadi."
        action={
          <Button
            variant="ghost"
            size="sm"
            icon={<RotateCcw className="size-3.5" />}
            onClick={reset}
          >
            Tozalash
          </Button>
        }
      />

      <div className="space-y-5 p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MONEY_FIELDS.map(({ key, label }) => (
            <Field key={key} label={label} htmlFor={`calc-${key}`}>
              <div className="relative">
                <Input
                  id={`calc-${key}`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="0"
                  value={form[key]}
                  onChange={(event) => {
                    setField(key, event.target.value);
                  }}
                  className="pr-12"
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[12px] text-slate-400">
                  so‘m
                </span>
              </div>
            </Field>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PERCENT_FIELDS.map(({ key, label }) => (
            <Field key={key} label={label} htmlFor={`calc-${key}`}>
              <div className="relative">
                <Input
                  id={`calc-${key}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  placeholder="0"
                  value={form[key]}
                  onChange={(event) => {
                    setField(key, event.target.value);
                  }}
                  className="pr-8"
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[12px] text-slate-400">
                  %
                </span>
              </div>
            </Field>
          ))}
        </div>

        {totalPercent >= 100 ? (
          <Alert tone="error" title="Ushlanmalar 100% dan oshdi">
            Jami {totalPercent.toFixed(1)}% — bunday holatda hech qanday sotuv
            narxi maqsadga erishtirmaydi. Komissiya yoki boshqa foizlarni
            kamaytiring.
          </Alert>
        ) : null}

        {result ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 px-4 py-3.5 ring-1 ring-blue-100 ring-inset">
              <div>
                <p className="text-[13px] font-medium text-blue-900">
                  Kerakli sotuv narxi
                </p>
                <p className="text-[12px] text-blue-700/70">
                  10 so‘mgacha yaxlitlangan
                </p>
              </div>
              <p className="text-xl font-semibold text-blue-900 tabular-nums">
                {formatNumber(result.sellPriceRounded)} so‘m
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Metric
                label="Aniq narx"
                value={`${formatNumber(result.sellPrice)} so‘m`}
              />
              <Metric
                label="Komissiya"
                value={`${formatNumber(
                  (result.sellPrice * percents.commissionPercent) / 100,
                )} so‘m`}
              />
              <Metric
                label="Jami ushlanma"
                value={`${formatNumber(result.deductionSum)} so‘m`}
                hint={`${result.totalPercent.toFixed(1)}%`}
              />
              <Metric
                label="Foyda"
                value={`${formatNumber(toNumber(form.profit))} so‘m`}
                hint={`${result.profitPercent.toFixed(1)}%`}
                tone="success"
              />
            </div>
          </div>
        ) : totalPercent < 100 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-6 text-center text-[13px] text-slate-500 ring-1 ring-slate-200 ring-inset">
            Hisoblash uchun tannarxni kiriting
          </div>
        ) : null}

        <p className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-400">
          <Info className="mt-px size-3.5 shrink-0" />
          Bu — taxminiy hisob va hech qayerga saqlanmaydi. Uzum’ga chop
          etiladigan yakuniy narx backend tomonidan tasdiqlanadi.
        </p>
      </div>
    </Card>
  );
}

function Metric({
  label,
  value,
  hint,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: 'neutral' | 'success';
}) {
  return (
    <div
      className={
        tone === 'success'
          ? 'rounded-xl bg-emerald-50 px-3 py-2.5'
          : 'rounded-xl bg-slate-50 px-3 py-2.5'
      }
    >
      <p
        className={
          tone === 'success'
            ? 'text-[12px] text-emerald-600'
            : 'text-[12px] text-slate-400'
        }
      >
        {label}
      </p>
      <p
        className={
          tone === 'success'
            ? 'mt-0.5 text-[13px] font-semibold text-emerald-800 tabular-nums'
            : 'mt-0.5 text-[13px] font-semibold text-slate-800 tabular-nums'
        }
      >
        {value}
        {hint ? (
          <span className="ml-1 font-normal text-slate-400">({hint})</span>
        ) : null}
      </p>
    </div>
  );
}
