'use client';

import { ArrowRight, KeyRound, RotateCw, Send } from 'lucide-react';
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
import { Alert, Button, Skeleton } from '@/shared/ui';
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
      <Alert
        tone="error"
        title="Kirish sessiyasini boshlab bo‘lmadi"
        action={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              session.restart();
            }}
          >
            Qayta urinish
          </Button>
        }
      >
        {getApiErrorMessage(session.createError)}
      </Alert>
    );
  }

  if (session.isExpired) {
    return (
      <Alert
        tone="warning"
        title="Havola eskirgan"
        action={
          <Button
            size="sm"
            icon={<RotateCw className="size-3.5" />}
            onClick={() => {
              setCode('');
              setError(null);
              session.restart();
            }}
          >
            Qaytadan
          </Button>
        }
      >
        Kirish sessiyasi muddati tugadi. Yangi havola oling.
      </Alert>
    );
  }

  return (
    <div className="space-y-5">
      {session.botUrl ? (
        <a
          href={session.botUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-blue-700"
        >
          <Send className="size-[18px] shrink-0" />
          <span className="text-sm font-medium">Telegram orqali kirish</span>
          <ArrowRight className="ml-auto size-4 shrink-0 opacity-70" />
        </a>
      ) : (
        <Alert tone="warning" title="Bot havolasi sozlanmagan">
          Backend’da <code>TELEGRAM_BOT_USERNAME</code> ko‘rsatilmagan — botga
          o‘tish havolasi mavjud emas.
        </Alert>
      )}

      <LoginSteps status={session.status} />

      {isPendingApproval ? (
        <Alert tone="info" title="Ariza ko‘rib chiqilmoqda">
          {session.message ??
            'Administrator hisobingizni tasdiqlagach kirishingiz mumkin bo‘ladi.'}
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="otp-code"
            className="block text-sm font-medium text-slate-700"
          >
            Bir martalik kod
          </label>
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
          <p className="text-[13px] text-slate-500">
            {canEnterCode
              ? (session.message ?? 'Botga yuborilgan kodni kiriting')
              : (session.message ??
                'Kod bot telefon raqamingizni olgandan keyin keladi')}
          </p>
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}

        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={isVerifying}
          disabled={!canEnterCode}
          icon={<KeyRound className="size-4" />}
        >
          Kirish
        </Button>
      </form>

      {session.secondsLeft !== null ? (
        <p className="text-center text-[12.5px] text-slate-400">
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
      <Skeleton className="h-12 w-full rounded-xl" />
      <div className="space-y-2.5">
        <Skeleton className="h-4 w-52" />
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-4 w-48" />
      </div>
      <Skeleton className="h-14 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}
