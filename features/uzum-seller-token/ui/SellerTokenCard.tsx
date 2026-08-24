'use client';

import {
  CircleCheck,
  KeyRound,
  OctagonX,
  Store,
  TriangleAlert,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';

import {
  useDeleteSellerTokenMutation,
  useGetSellerTokenStatusQuery,
  useSaveSellerTokenMutation,
} from '@/entities/uzum-seller';
import { getApiErrorMessage } from '@/shared/api';
import { formatDateTime } from '@/shared/lib/format';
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
  Field,
  Input,
  Modal,
  Skeleton,
} from '@/shared/ui';

/**
 * Uzum Seller tokenini boshqarish.
 *
 * Token faqat yuboriladi — backend uni shifrlab saqlaydi va hech qanday
 * javobda qaytarmaydi, shuning uchun bu yerda mavjud qiymatni ko'rsatish
 * yoki oldindan to'ldirish imkoni yo'q.
 */
export function SellerTokenCard() {
  const status = useGetSellerTokenStatusQuery();
  const [saveToken, { isLoading: isSaving }] = useSaveSellerTokenMutation();
  const [deleteToken, { isLoading: isDeleting }] =
    useDeleteSellerTokenMutation();

  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    try {
      await saveToken({ token: token.trim() }).unwrap();
      setToken('');
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  async function remove() {
    setError(null);

    try {
      await deleteToken().unwrap();
      setConfirmOpen(false);
    } catch (caught) {
      setError(getApiErrorMessage(caught as never));
    }
  }

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b px-5 py-4">
        <CardTitle className="text-base">Uzum Seller tokeni</CardTitle>
        <CardDescription>
          Sinxronizatsiya va narx yangilash uchun kerak. Fayl yaratish uchun
          token shart emas.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 p-5">
        {status.isLoading ? (
          <Skeleton className="h-16 w-full rounded-lg" />
        ) : status.data?.hasToken ? (
          <>
            <Alert variant="success">
              <CircleCheck />
              <AlertTitle>Token saqlangan</AlertTitle>
              <AlertDescription>
                {status.data.shopTitle || status.data.shopId ? (
                  <span className="flex items-center gap-1.5">
                    <Store className="size-3.5" />
                    {status.data.shopTitle ?? status.data.shopId}
                  </span>
                ) : null}
                {status.data.lastVerifiedAt ? (
                  <span>
                    Oxirgi tekshiruv:{' '}
                    {formatDateTime(status.data.lastVerifiedAt)}
                  </span>
                ) : null}
              </AlertDescription>
            </Alert>

            {status.data.lastError ? (
              <Alert variant="warning">
                <TriangleAlert />
                <AlertTitle>Oxirgi so‘rovda xato</AlertTitle>
                <AlertDescription>{status.data.lastError}</AlertDescription>
              </Alert>
            ) : null}
          </>
        ) : (
          <Alert variant="info">
            <KeyRound />
            <AlertTitle>Token qo‘shilmagan</AlertTitle>
            <AlertDescription>
              Uzum Seller kabinetidan API token oling va shu yerga joylashtiring.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={submit} className="space-y-3">
          <Field
            label={status.data?.hasToken ? 'Tokenni almashtirish' : 'API token'}
            htmlFor="uzum-token"
            hint="Backend saqlashdan oldin tokenni Uzum’ga so‘rov bilan tekshiradi."
            error={error}
          >
            <Input
              id="uzum-token"
              type="password"
              autoComplete="off"
              value={token}
              aria-invalid={Boolean(error)}
              placeholder="••••••••••••••••"
              onChange={(event) => {
                setToken(event.target.value);
                setError(null);
              }}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="submit"
              disabled={token.trim().length < 8}
              loading={isSaving}
            >
              {isSaving ? null : <KeyRound />}
              Saqlash va tekshirish
            </Button>

            {status.data?.hasToken ? (
              <Button
                type="button"
                variant="ghost"
                className="text-muted-foreground hover:text-destructive"
                onClick={() => {
                  setConfirmOpen(true);
                }}
              >
                O‘chirish
              </Button>
            ) : null}
          </div>
        </form>
      </CardContent>

      <Modal
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
        }}
        title="Tokenni o‘chirasizmi?"
        description="Sinxronizatsiya va narx yangilash ishlamay qoladi. Eksport fayllari saqlanib qoladi."
        footer={
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={isDeleting}
              onClick={() => {
                setConfirmOpen(false);
              }}
            >
              Yo‘q
            </Button>
            <Button
              variant="destructive"
              size="sm"
              loading={isDeleting}
              onClick={() => void remove()}
            >
              Ha, o‘chirilsin
            </Button>
          </>
        }
      >
        {error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm text-muted-foreground">
            Tokenni istalgan vaqtda qaytadan qo‘shishingiz mumkin.
          </p>
        )}
      </Modal>
    </Card>
  );
}
