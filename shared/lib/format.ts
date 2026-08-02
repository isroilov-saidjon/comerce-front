/** Sana/vaqt va son formatlash — barcha sahifalarda bir xil ko'rinish uchun. */

const numberFormatter = new Intl.NumberFormat('uz-UZ');

/** Butun songa yaxlitlab, mingliklarni ajratib ko'rsatadi. */
export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';

  return numberFormatter.format(Math.round(value));
}


const dateTimeFormatter = new Intl.DateTimeFormat('uz-UZ', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatDateTime(value: string | Date | null | undefined): string {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  return dateTimeFormatter.format(date);
}

/** "3 daqiqa oldin" ko'rinishidagi nisbiy vaqt. */
export function formatRelative(value: string | Date | null | undefined): string {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absolute = Math.abs(diffSeconds);

  const formatter = new Intl.RelativeTimeFormat('uz-UZ', { numeric: 'auto' });

  if (absolute < 60) return formatter.format(Math.round(diffSeconds), 'second');
  if (absolute < 3600) {
    return formatter.format(Math.round(diffSeconds / 60), 'minute');
  }
  if (absolute < 86_400) {
    return formatter.format(Math.round(diffSeconds / 3600), 'hour');
  }

  return formatter.format(Math.round(diffSeconds / 86_400), 'day');
}
