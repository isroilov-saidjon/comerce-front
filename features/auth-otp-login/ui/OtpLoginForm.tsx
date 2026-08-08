'use client';

import {
  ArrowRight,
  Info,
  KeyRound,
  OctagonX,
  RotateCw,
  Send,
  TriangleAlert,
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import {
  LOGIN_SESSION_STATUS,
  sessionEstablished,
  useVerifyOtpMutation,
} from '@/entities/session';
import { getApiErrorMessage, getApiErrorStatus } from '@/shared/api';
import { ROUTES } from '@/shared/config/routes';
import { writeTokens } from '@/shared/lib/token-storage';
import { useAppDispatch } from '@/shared/store';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Field,
  Skeleton,
} from '@/shared/ui';
import { clearLoginSession } from '../model/login-session-storage';
import { useLoginSession } from '../model/use-login-session';
import { OTP_CODE_LENGTH, otpCodeSchema } from '../model/schema';
import { LoginSteps } from './LoginSteps';
import { OtpCodeInput } from './OtpCodeInput';

export function OtpLoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const session = useLoginSession();
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const canEnterCode = session.status === LOGIN_SESSION_STATUS.OTP_SENT;
  const isPendingApproval =
    session.status === LOGIN_SESSION_STATUS.WAITING_APPROVAL;

  async function submit(value: string) {
    if (!session.token || isVerifying) return;

    const parsed = otpCodeSchema.safeParse(value);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? null);
      return;
    }

    setError(null);

    try {
      const tokens = await verifyOtp({
        sessionToken: session.token,
        code: parsed.data,
      }).unwrap();

      writeTokens({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      });
      clearLoginSession();
      dispatch(sessionEstablished(tokens.user));

      const next = searchParams.get('next');
      router.replace(next?.startsWith('/') ? next : ROUTES.dashboard);
    } catch (caught) {
      // Backend ataylab bir xil 401 qaytaradi (kod xato / muddati tugagan /
      // sessiya yaroqsiz) — matn ham shunga mos umumiy bo'ladi.
      setError(
        getApiErrorStatus(caught as never) === 401
          ? 'Kod noto‘g‘ri yoki muddati tugagan. Botdan yangi kod oling.'
          : getApiErrorMessage(caught as never),
      );
      setCode('');
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit(code);
  }

  if (session.isPreparing) {
    return <PreparingSkeleton />;
  }

  if (session.createError) {
    return (
      <Alert variant="destructive">
        <OctagonX />
        <AlertTitle>Kirish sessiyasini boshlab bo‘lmadi</AlertTitle>
        <AlertDescription>
          <p>{getApiErrorMessage(session.createError)}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              session.restart();
            }}
          >
            Qayta urinish
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (session.isExpired) {
    return (
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>Havola eskirgan</AlertTitle>
        <AlertDescription>
          <p>Kirish sessiyasi muddati tugadi. Yangi havola oling.</p>
          <Button
            size="sm"
            onClick={() => {
              setCode('');
              setError(null);
              session.restart();
            }}
          >
            <RotateCw />
            Qaytadan
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-5">
      <div className="text-center">
        <p className="font-display text-lg font-bold">Kodni kiriting</p>
        <p className="mt-1.5 text-sm text-muted-foreground/70">
          Telegram botga yuborilgan 6 xonali kod
        </p>
      </div>

      {session.botUrl ? (
        <Button asChild size="lg" className="w-full justify-start">
          <a href={session.botUrl} target="_blank" rel="noreferrer">
            <Send />
            <span>Telegram orqali kirish</span>
            <ArrowRight className="ml-auto opacity-70" />
          </a>
        </Button>
      ) : (
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>Bot havolasi sozlanmagan</AlertTitle>
          <AlertDescription>
            Backend’da <code>TELEGRAM_BOT_USERNAME</code> ko‘rsatilmagan — botga
            o‘tish havolasi mavjud emas.
          </AlertDescription>
        </Alert>
      )}

      <LoginSteps status={session.status} />

      {isPendingApproval ? (
        <Alert variant="info">
          <Info />
          <AlertTitle>Ariza ko‘rib chiqilmoqda</AlertTitle>
          <AlertDescription>
            {session.message ??
              'Administrator hisobingizni tasdiqlagach kirishingiz mumkin bo‘ladi.'}
          </AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field
          label="Bir martalik kod"
          htmlFor="otp-code"
          hint={
            canEnterCode
              ? (session.message ?? 'Botga yuborilgan kodni kiriting')
              : (session.message ??
                'Kod bot telefon raqamingizni olgandan keyin keladi')
          }
        >
          <OtpCodeInput
            id="otp-code"
            value={code}
            disabled={!canEnterCode || isVerifying}
            invalid={Boolean(error)}
            onChange={(next) => {
              setCode(next);
              setError(null);

              // Oxirgi raqam kiritilishi bilan yuboriladi — foydalanuvchi
              // qo'shimcha tugma bosib o'tirmaydi.
              if (next.length === OTP_CODE_LENGTH) void submit(next);
            }}
          />
        </Field>

        {error ? (
          <Alert variant="destructive">
            <OctagonX />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        <Button
          type="submit"
          size="lg"
          className="w-full"
          loading={isVerifying}
          disabled={!canEnterCode}
        >
          {isVerifying ? null : <KeyRound />}
          Kirish
        </Button>
      </form>

      {session.secondsLeft !== null ? (
        <p className="text-center text-xs text-muted-foreground">
          Havola amal qilish muddati:{' '}
          <span className="tabular-nums">
            {String(Math.floor(session.secondsLeft / 60)).padStart(2, '0')}:
            {String(session.secondsLeft % 60).padStart(2, '0')}
          </span>
        </p>
      ) : null}
    </div>
  );
}

function PreparingSkeleton() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-12 w-full rounded-lg" />
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-52" />
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="h-14 w-full rounded-lg" />
      <Skeleton className="h-12 w-full rounded-lg" />
    </div>
  );
}
