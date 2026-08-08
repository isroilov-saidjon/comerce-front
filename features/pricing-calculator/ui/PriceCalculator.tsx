'use client';

import { Calculator, Info, OctagonX, RotateCcw, TriangleAlert } from 'lucide-react';

import { cn } from '@/shared/lib/cn';
import { formatNumber } from '@/shared/lib/format';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/shared/ui';
import {
  useCalculatorForm,
  type CalculatorField,
  type CalculatorMode,
} from '../model/calculator-store';
import {
  calculateCostPrice,
  calculateSellPrice,
  totalDeductionPercent,
} from '../model/formula';

const MODE_TABS: { value: CalculatorMode; label: string; hint: string }[] = [
  {
    value: 'sell',
    label: 'Sotuv narxini topish',
    hint: 'Tannarx ma’lum — qaysi narxda sotish kerakligini hisoblaydi.',
  },
  {
    value: 'cost',
    label: 'Tannarxni topish',
    hint: 'Sotuv narxi ma’lum — ko‘pi bilan qanchaga sotib olish mumkinligini hisoblaydi.',
  },
];

/** Birinchi maydon rejimga qarab almashadi, qolganlari umumiy. */
const PRIMARY_FIELD: Record<
  CalculatorMode,
  { key: CalculatorField; label: string }
> = {
  sell: { key: 'cost', label: 'Tannarx' },
  cost: { key: 'sell', label: 'Sotuv narxi' },
};

const SHARED_MONEY_FIELDS: { key: CalculatorField; label: string }[] = [
  { key: 'profit', label: 'Foyda' },
  { key: 'packaging', label: 'Upakovka' },
  { key: 'logistics', label: 'Logistika' },
];

const PERCENT_FIELDS: { key: CalculatorField; label: string }[] = [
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
  const { form, setField, setMode, reset } = useCalculatorForm();

  const percents = {
    miscPercent: toNumber(form.misc),
    marketingPercent: toNumber(form.marketing),
    taxBankPercent: toNumber(form.tax),
    commissionPercent: toNumber(form.commission),
  };

  const totalPercent = totalDeductionPercent(percents);
  const percentsBroken = totalPercent >= 100;

  const primary = PRIMARY_FIELD[form.mode];
  const hasPrimary = form[primary.key].trim() !== '';

  const shared = {
    profitSum: toNumber(form.profit),
    packaging: toNumber(form.packaging),
    logistics: toNumber(form.logistics),
    ...percents,
  };

  const sellResult =
    form.mode === 'sell' && hasPrimary
      ? calculateSellPrice({ costSum: toNumber(form.cost), ...shared })
      : null;

  const costResult =
    form.mode === 'cost' && hasPrimary
      ? calculateCostPrice({ sellPrice: toNumber(form.sell), ...shared })
      : null;

  const moneyFields = [primary, ...SHARED_MONEY_FIELDS];

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="flex items-center gap-2 text-base">
          <Calculator className="size-4 text-primary" />
          Tezkor kalkulyator
        </CardTitle>
        <CardDescription className="text-sm">
          {MODE_TABS.find((tab) => tab.value === form.mode)?.hint}
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw />
            Tozalash
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-5 p-5">
        <Tabs
          value={form.mode}
          onValueChange={(value) => {
            setMode(value as CalculatorMode);
          }}
        >
          <TabsList aria-label="Hisob yo‘nalishi" className="w-full">
            {MODE_TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="flex-1">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {moneyFields.map(({ key, label }) => (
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
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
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
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
            </Field>
          ))}
        </div>

        {percentsBroken ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertTitle>Ushlanmalar 100% dan oshdi</AlertTitle>
            <AlertDescription>
              Jami {totalPercent.toFixed(1)}% — bunday holatda hisob ma’noga ega
              emas. Komissiya yoki boshqa foizlarni kamaytiring.
            </AlertDescription>
          </Alert>
        ) : null}

        {sellResult ? (
          <div className="space-y-3">
            <Headline
              label="Kerakli sotuv narxi"
              hint="10 so‘mgacha yaxlitlangan"
              value={`${formatNumber(sellResult.sellPriceRounded)} so‘m`}
            />

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Metric
                label="Aniq narx"
                value={`${formatNumber(sellResult.sellPrice)} so‘m`}
              />
              <Metric
                label="Komissiya"
                value={`${formatNumber(
                  (sellResult.sellPrice * percents.commissionPercent) / 100,
                )} so‘m`}
              />
              <Metric
                label="Jami ushlanma"
                value={`${formatNumber(sellResult.deductionSum)} so‘m`}
                hint={`${sellResult.totalPercent.toFixed(1)}%`}
              />
              <Metric
                label="Foyda"
                value={`${formatNumber(shared.profitSum)} so‘m`}
                hint={`${sellResult.profitPercent.toFixed(1)}%`}
                tone="success"
              />
            </div>
          </div>
        ) : null}

        {costResult ? (
          costResult.isViable ? (
            <div className="space-y-3">
              <Headline
                label="Maksimal tannarx"
                hint="Bundan qimmatga olsangiz, maqsad foyda chiqmaydi"
                value={`${formatNumber(costResult.maxCost)} so‘m`}
              />

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Metric
                  label="Qo‘lga tegadi"
                  value={`${formatNumber(costResult.netReceived)} so‘m`}
                />
                <Metric
                  label="Komissiya"
                  value={`${formatNumber(
                    (toNumber(form.sell) * percents.commissionPercent) / 100,
                  )} so‘m`}
                />
                <Metric
                  label="Jami ushlanma"
                  value={`${formatNumber(costResult.deductionSum)} so‘m`}
                  hint={`${costResult.totalPercent.toFixed(1)}%`}
                />
                <Metric
                  label="Foyda"
                  value={`${formatNumber(shared.profitSum)} so‘m`}
                  hint={`${costResult.profitPercent.toFixed(1)}%`}
                  tone="success"
                />
              </div>
            </div>
          ) : (
            <Alert variant="warning">
              <TriangleAlert />
              <AlertTitle>Bu narxda maqsadga erishib bo‘lmaydi</AlertTitle>
              <AlertDescription>
                Ushlanmalar, upakovka, logistika va foydadan keyin tannarxga joy
                qolmaydi ({formatNumber(costResult.maxCost)} so‘m). Sotuv
                narxini oshiring yoki maqsad foydani kamaytiring.
              </AlertDescription>
            </Alert>
          )
        ) : null}

        {!hasPrimary && !percentsBroken ? (
          <div className="rounded-lg border bg-muted/40 px-4 py-6 text-center text-sm text-muted-foreground">
            Hisoblash uchun {primary.label.toLowerCase()}ni kiriting
          </div>
        ) : null}

        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-px size-3.5 shrink-0" />
          Bu — taxminiy hisob va hech qayerga saqlanmaydi. Uzum’ga chop
          etiladigan yakuniy narx backend tomonidan tasdiqlanadi.
        </p>
      </CardContent>
    </Card>
  );
}

function Headline({
  label,
  hint,
  value,
}: {
  label: string;
  hint: string;
  value: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/25 bg-primary/10 px-4 py-3.5">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <p className="text-xl font-semibold tabular-nums">{value}</p>
    </div>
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
  const isSuccess = tone === 'success';

  return (
    <div
      className={cn(
        'rounded-lg px-3 py-2.5',
        isSuccess ? 'bg-success/12' : 'bg-muted',
      )}
    >
      <p
        className={cn(
          'text-xs',
          isSuccess ? 'text-success' : 'text-muted-foreground',
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          'mt-0.5 text-sm font-semibold tabular-nums',
          isSuccess && 'text-success',
        )}
      >
        {value}
        {hint ? (
          <span className="ml-1 font-normal text-muted-foreground">
            ({hint})
          </span>
        ) : null}
      </p>
    </div>
  );
}
