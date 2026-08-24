'use client';

import { CircleCheck, OctagonX, TriangleAlert } from 'lucide-react';

import type { ExportPreview, ValidationIssue } from '@/entities/uzum-export';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Card,
  CardContent,
} from '@/shared/ui';

/**
 * Ikki bosqichli tasdiqning ko'rish bosqichi.
 *
 * Bu yerda hech narsa yaratilmaydi — foydalanuvchi qaysi kategoriya, nechta
 * qator chiqishini va nima yetishmayotganini ko'radi. Bitta `issue` qolsa
 * ham tasdiq tugmasi ochilmaydi.
 */
export function ExportPreviewPanel({ preview }: { preview: ExportPreview }) {
  const blocking = preview.products.filter(
    (product) => product.issues.length > 0,
  );
  const warned = preview.products.filter(
    (product) => product.issues.length === 0 && product.warnings.length > 0,
  );

  return (
    <div className="space-y-4">
      <Card className="gap-0 py-0">
        <CardContent className="grid gap-x-6 gap-y-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <Fact label="Kategoriya" value={preview.categoryTitle}>
            <span className="mt-1 block truncate text-xs text-muted-foreground/70">
              {preview.categoryFullPath}
            </span>
          </Fact>
          <Fact label="Kartochka" value={String(preview.productCount)} />
          <Fact
            label="Fayldagi qator"
            value={`${preview.rowCount} / ${preview.maxRowsPerFile}`}
          />
          <Fact label="Shablon" value={preview.templateVersion} />
        </CardContent>
      </Card>

      {preview.isValid ? (
        <Alert variant="success">
          <CircleCheck />
          <AlertTitle>Eksportga tayyor</AlertTitle>
          <AlertDescription>
            {preview.productCount} ta kartochka, {preview.rowCount} ta qator.
            Fayl faqat siz tasdiqlaganingizdan keyin yaratiladi.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="destructive">
          <OctagonX />
          <AlertTitle>Eksport to‘xtatildi</AlertTitle>
          <AlertDescription>
            {blocking.length} ta kartochkada to‘ldirilmagan majburiy maydon bor.
            Uzum bitta xato qatorli faylni ham qabul qilmaydi — avval ularni
            tuzating.
          </AlertDescription>
        </Alert>
      )}

      {blocking.map((product) => (
        <IssueList
          key={product.productId || 'export'}
          title={product.titleRu ?? (product.skuGroupKey || 'Eksport')}
          subtitle={`${product.skuCount} SKU`}
          issues={product.issues}
          tone="error"
        />
      ))}

      {warned.map((product) => (
        <IssueList
          key={product.productId}
          title={product.titleRu ?? product.skuGroupKey}
          subtitle={`${product.skuCount} SKU`}
          issues={product.warnings}
          tone="warning"
        />
      ))}
    </div>
  );
}

function Fact({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-semibold tracking-wider text-muted-foreground/70 uppercase">
        {label}
      </p>
      <p className="mt-1.5 truncate font-display font-bold">{value}</p>
      {children}
    </div>
  );
}

function IssueList({
  title,
  subtitle,
  issues,
  tone,
}: {
  title: string;
  subtitle: string;
  issues: ValidationIssue[];
  tone: 'error' | 'warning';
}) {
  const isError = tone === 'error';

  return (
    <Card className="gap-0 py-0">
      <CardContent className="p-4">
        <div className="mb-2.5 flex flex-wrap items-center gap-2">
          {isError ? (
            <OctagonX className="size-4 shrink-0 text-destructive" />
          ) : (
            <TriangleAlert className="size-4 shrink-0 text-warning" />
          )}
          <p className="min-w-0 truncate font-semibold">{title}</p>
          <Badge variant="muted">{subtitle}</Badge>
          <Badge
            variant={isError ? 'destructive' : 'warning'}
            className="ml-auto"
          >
            {issues.length} ta {isError ? 'xato' : 'ogohlantirish'}
          </Badge>
        </div>

        <ul className="space-y-1.5">
          {issues.map((issue, index) => (
            <li
              key={`${issue.path}-${issue.field}-${index}`}
              className="flex gap-2 text-sm text-muted-foreground"
            >
              <code className="shrink-0 rounded bg-chip px-1.5 py-0.5 text-2xs text-muted-foreground">
                {issue.path}.{issue.field}
              </code>
              <span className="min-w-0">{issue.message}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
