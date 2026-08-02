'use client';

import { ShieldCheck } from 'lucide-react';

import { useSession } from '@/entities/session';
import {
  PERMISSION_LABELS,
  WILDCARD_PERMISSION,
  type PermissionCode,
} from '@/entities/user';
import { Badge, Card, CardHeader } from '@/shared/ui';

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
    <Card>
      <CardHeader
        title="Sizning ruxsatlaringiz"
        description="Backend har so‘rovda shu ro‘yxatni qaytadan tekshiradi"
      />

      <div className="p-5">
        {isFounder ? (
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-4 shrink-0 text-blue-600" />
            <p className="text-[13px] text-slate-600">
              <span className="font-medium text-slate-900">To‘liq huquq</span> —
              tizimdagi barcha amallar ochiq.
            </p>
          </div>
        ) : known.length === 0 ? (
          <p className="text-[13px] text-slate-500">
            Hozircha hech qanday ruxsat berilmagan. Administrator ruxsat
            bergach, tegishli bo‘limlar yon panelda paydo bo‘ladi.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {known.map((code) => (
              <Badge key={code} tone="accent">
                {PERMISSION_LABELS[code]}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
