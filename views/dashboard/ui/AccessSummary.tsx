'use client';

import { ShieldCheck } from 'lucide-react';

import { useSession } from '@/entities/session';
import {
  PERMISSION_LABELS,
  WILDCARD_PERMISSION,
  type PermissionCode,
} from '@/entities/user';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui';

/**
 * Foydalanuvchining amaldagi ruxsatlari.
 *
 * Bu ro'yxat `GET /auth/me` javobidan keladi — frontend hech narsani
 * o'zi hisoblamaydi.
 */
export function AccessSummary() {
  const { user } = useSession();
  const permissions = user?.permissions ?? [];
  const isFounder = permissions.includes(WILDCARD_PERMISSION);

  const known = permissions.filter(
    (code): code is PermissionCode => code in PERMISSION_LABELS,
  );

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base">Sizning ruxsatlaringiz</CardTitle>
        <CardDescription className="text-sm">
          Backend har so‘rovda shu ro‘yxatni qaytadan tekshiradi
        </CardDescription>
      </CardHeader>

      <CardContent className="p-5">
        {isFounder ? (
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-4 shrink-0 text-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">To‘liq huquq</span> —
              tizimdagi barcha amallar ochiq.
            </p>
          </div>
        ) : known.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Hozircha hech qanday ruxsat berilmagan. Administrator ruxsat
            bergach, tegishli bo‘limlar yon panelda paydo bo‘ladi.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {known.map((code) => (
              <Badge key={code} variant="accent">
                {PERMISSION_LABELS[code]}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
