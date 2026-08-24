'use client';

import { useCallback, useMemo, useState } from 'react';

import type { ProductListItem } from '@/entities/product';

/**
 * Eksport qoralamasi — tanlangan kartochkalar to'plami.
 *
 * Uzum bitta faylda faqat bitta kategoriyani qabul qiladi, shuning uchun
 * birinchi tanlangan mahsulotning kategoriyasi butun to'plamni qulflaydi:
 * boshqa kategoriyadagilar tanlanmaydigan bo'lib qoladi. Backend ham buni
 * tekshiradi (400), lekin foydalanuvchi buni tanlash paytida ko'rgani
 * yaxshiroq.
 */
export function useExportDraft() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [lockedCategoryId, setLockedCategoryId] = useState<number | null>(null);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggle = useCallback((product: ProductListItem) => {
    setSelectedIds((current) => {
      if (current.includes(product.id)) {
        const next = current.filter((id) => id !== product.id);

        // Oxirgisi olib tashlanganda kategoriya qulfi ham bo'shaydi.
        if (next.length === 0) setLockedCategoryId(null);

        return next;
      }

      if (product.category) setLockedCategoryId(product.category.id);

      return [...current, product.id];
    });
  }, []);

  const clear = useCallback(() => {
    setSelectedIds([]);
    setLockedCategoryId(null);
  }, []);

  /** Kategoriya qulflangach, boshqa kategoriyadagi kartochka tanlanmaydi. */
  const isSelectable = useCallback(
    (product: ProductListItem) =>
      lockedCategoryId === null ||
      selectedSet.has(product.id) ||
      product.category?.id === lockedCategoryId,
    [lockedCategoryId, selectedSet],
  );

  return {
    selectedIds,
    selectedSet,
    lockedCategoryId,
    toggle,
    clear,
    isSelectable,
    isSelected: useCallback(
      (id: string) => selectedSet.has(id),
      [selectedSet],
    ),
  };
}
