'use client';

import { RotateCw } from 'lucide-react';
import { useState } from 'react';

import { useRetryGenerationRequestMutation } from '@/entities/generation';
import { getApiErrorMessage } from '@/shared/api';
import { Alert, Button } from '@/shared/ui';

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
    <div className="space-y-2">
      <Button
        variant="secondary"
        size="sm"
        loading={isLoading}
        icon={<RotateCw className="size-3.5" />}
        onClick={() => void run()}
      >
        Xatolarni qayta urinish ({failedCount})
      </Button>

      {error ? <Alert tone="error">{error}</Alert> : null}
    </div>
  );
}
