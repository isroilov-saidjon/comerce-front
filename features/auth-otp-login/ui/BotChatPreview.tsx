/**
 * Telegram suhbatining statik ko'rinishi — foydalanuvchi botda nimani
 * kutishini oldindan ko'rsatadi (dizayndagi "Telegram kirish" ekrani).
 *
 * Bu shunchaki illyustratsiya: hech qanday real xabar yoki kod bu yerda
 * ko'rsatilmaydi.
 */
export function BotChatPreview() {
  return (
    <div
      aria-hidden
      className="w-[230px] shrink-0 rounded-3xl border border-border bg-[#0f151f] p-3.5"
    >
      <div className="flex h-[360px] flex-col rounded-2xl bg-[#17212b] p-3.5">
        <div className="mb-4 flex items-center gap-2">
          <span className="bg-brand size-6 shrink-0 rounded-full" />
          <span className="text-xs font-bold text-white">Comerce Bot</span>
        </div>

        <p className="mb-2.5 rounded-xl bg-[#232e3c] px-3 py-2.5 text-2xs leading-relaxed text-[#e6e9ec]">
          Xush kelibsiz! Kirish uchun telefon raqamingizni ulashing.
        </p>

        <p className="bg-brand mb-2.5 self-end rounded-xl px-3.5 py-2.5 text-2xs text-white">
          📱 Raqamni ulashish
        </p>

        <p className="rounded-xl bg-[#232e3c] px-3 py-2.5 text-2xs leading-relaxed text-[#e6e9ec]">
          Kodingiz:{' '}
          <b className="tracking-[2px] text-icon-accent">••• •••</b>
          <br />
          1 daqiqa amal qiladi.
        </p>
      </div>
    </div>
  );
}
