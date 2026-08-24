'use client';

import { Info, Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { CreateExportFlow } from '@/features/uzum-export-create';
import { SellerTokenCard } from '@/features/uzum-seller-token';
import { SyncUzumButton } from '@/features/uzum-sync';
import { ROUTES } from '@/shared/config/routes';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui';
import { ExportHistory } from './ExportHistory';

/**
 * Uzum'ga chiqarish sahifasi.
 *
 * Uzum Seller API'da mahsulot yaratish endpoint'i yo'q — yaratish oqimi
 * ommaviy yuklash fayli orqali ketadi. Shuning uchun sahifa uch qismdan
 * iborat: fayl yaratish, tarix va Uzum'da paydo bo'lgandan keyingi
 * sinxronizatsiya.
 */
export function UzumPublishPage() {
  const router = useRouter();
  const [creating, setCreating] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <Alert variant="info">
        <Info />
        <AlertTitle>Uzum mahsulotni API orqali yaratmaydi</AlertTitle>
        <AlertDescription>
          Comerce to‘ldirilgan <code>.xlsm</code> faylni tayyorlaydi. Uni
          yuklab olib, Uzum shaxsiy kabinetidagi «Массовое создание товаров»
          bo‘limiga qo‘lda yuklaysiz — keyin sinxronizatsiya kartochkalarni
          topib beradi.
        </AlertDescription>
      </Alert>

      {creating ? (
        <Card className="gap-0 py-0">
          <CardHeader className="relative border-b px-5 py-4 pr-14">
            <CardTitle className="text-base">Yangi eksport</CardTitle>
            <CardDescription>
              Bitta faylda faqat bitta kategoriya bo‘lishi mumkin.
            </CardDescription>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Yopish"
              className="absolute top-4 right-4"
              onClick={() => {
                setCreating(false);
              }}
            >
              <X />
            </Button>
          </CardHeader>

          <CardContent className="p-5">
            <CreateExportFlow
              onCreated={(exportId) => {
                setCreating(false);
                router.push(`${ROUTES.publishJobs}/${exportId}`);
              }}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Eksportlar</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Yaratilgan fayllar va ularning holati.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SyncUzumButton />
            <Button
              onClick={() => {
                setCreating(true);
              }}
            >
              <Plus />
              Yangi eksport
            </Button>
          </div>
        </div>
      )}

      {creating ? null : <ExportHistory />}

      <SellerTokenCard />
    </div>
  );
}
