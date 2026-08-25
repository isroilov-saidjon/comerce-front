'use client';

import { OctagonX, RotateCw } from 'lucide-react';
import { useState } from 'react';

import { useRetryGenerationRequestMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { Alert, AlertDescription, Button } from '@/shared/ui';

/**
 * Xato tugagan variantlarni qayta navbatga qo'yish.
 *
 * Backend faqat `FAILED` holatdagilarni qayta ishga tushiradi va urinishlar
 * chegarasini tekshiradi — chegara tugagan bo'lsa 400 qaytaradi.
 */
export function RetryGenerationButton({
  requestId,
  failedCount,
}: {
  requestId: string;
  failedCount: number;
}) {
  const [error, setError] = useState<string | null>(null);
  const [retryRequest, { isLoading }] = useRetryGenerationRequestMutation();

  async function run() {
    setError(null);

    try {
      await retryRequest(requestId).unwrap();
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <Button
        variant="outline"
        size="sm"
        loading={isLoading}
        onClick={() => void run()}
      >
        {isLoading ? null : <RotateCw />}
        Xatolarni qayta urinish ({failedCount})
      </Button>

      {error ? (
        <Alert variant="destructive" className="text-sm max-w-xs">
          <OctagonX className="size-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  );
}
