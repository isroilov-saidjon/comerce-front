'use client';

import { ArrowLeft, ArrowRight, FileSpreadsheet, OctagonX } from 'lucide-react';
import { useState } from 'react';

import {
  useCreateExportMutation,
  usePreviewExportMutation,
  type ExportPreview,
} from '@/entities/uzum-export';
import { getApiErrorMessage } from '@/shared/api';
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
} from '@/shared/ui';
import { useExportDraft } from '../model/use-export-draft';
import { ExportPreviewPanel } from './ExportPreviewPanel';
import { ProductPicker } from './ProductPicker';

/**
 * Uzum uchun `.xlsm` fayl yaratish oqimi.
 *
 * Ikki bosqichli (AGENTS.md 3-qoida va backend `confirmed: true` talabi):
 * avval to'liq ko'rib chiqish ekrani, keyin alohida tasdiq. Bitta tugma
 * bosish bilan fayl hech qachon yaratilmaydi.
 */
export function CreateExportFlow({
  onCreated,
}: {
  onCreated: (exportId: string) => void;
}) {
  const draft = useExportDraft();
  const [preview, setPreview] = useState<ExportPreview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [runPreview, { isLoading: isPreviewing }] = usePreviewExportMutation();
  const [createExport, { isLoading: isCreating }] = useCreateExportMutation();

  async function goToReview() {
    setError(null);

    try {
      const result = await runPreview({
        productIds: draft.selectedIds,
      }).unwrap();

      setPreview(result);
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  async function confirmCreate() {
    setError(null);

    try {
      const job = await createExport({
        productIds: draft.selectedIds,
        confirmed: true,
      }).unwrap();

      onCreated(job.id);
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  if (preview) {
    return (
      <div className="space-y-5">
        <ExportPreviewPanel preview={preview} />

        {error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            disabled={isCreating}
            onClick={() => {
              setPreview(null);
              setError(null);
            }}
          >
            <ArrowLeft />
            Tanlashga qaytish
          </Button>

          <Button
            size="lg"
            disabled={!preview.isValid}
            loading={isCreating}
            onClick={() => void confirmCreate()}
          >
            {isCreating ? null : <FileSpreadsheet />}
            Tasdiqlayman — faylni yarat
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <ProductPicker
        isSelected={draft.isSelected}
        isSelectable={draft.isSelectable}
        onToggle={draft.toggle}
        lockedCategoryId={draft.lockedCategoryId}
      />

      {error ? (
        <Alert variant="destructive">
          <OctagonX />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <Card className="gap-0 py-0">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="font-semibold">
              {draft.selectedIds.length} ta kartochka tanlandi
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Keyingi qadamda nima chiqishini ko‘rasiz — fayl hali
              yaratilmaydi.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {draft.selectedIds.length > 0 ? (
              <Button variant="ghost" size="sm" onClick={draft.clear}>
                Tozalash
              </Button>
            ) : null}
            <Button
              disabled={draft.selectedIds.length === 0}
              loading={isPreviewing}
              onClick={() => void goToReview()}
            >
              Ko‘rib chiqish
              {isPreviewing ? null : <ArrowRight />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
