/** Utilitas tanggal/waktu tanpa dependensi Intl agar aman di Hermes. */

const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;
const MONTH_LABELS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
] as const;

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** Kunci tanggal lokal, format YYYY-MM-DD. */
export const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

export const addDays = (base: Date, days: number): Date => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
};

/** "20:30" */
export const formatTime = (iso: string): string => {
  const d = new Date(iso);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

/** "Sen, 6 Jul" atau "Hari Ini"/"Besok"/"Kemarin". */
export const formatDateLabel = (iso: string): string => {
  const d = new Date(iso);
  const key = toDateKey(d);
  const today = new Date();
  if (key === toDateKey(today)) return 'Hari Ini';
  if (key === toDateKey(addDays(today, 1))) return 'Besok';
  if (key === toDateKey(addDays(today, -1))) return 'Kemarin';
  return `${DAY_LABELS[d.getDay()]}, ${d.getDate()} ${MONTH_LABELS[d.getMonth()]}`;
};

/** "Sen, 6 Jul 20:30" */
export const formatKickoff = (iso: string): string =>
  `${formatDateLabel(iso)} ${formatTime(iso)}`;

export interface DayOption {
  key: string;
  dayLabel: string;
  dateLabel: string;
  isToday: boolean;
}

/** Pilihan hari untuk date picker horizontal (-3 s/d +3 hari). */
export const getDayOptions = (): DayOption[] => {
  const today = new Date();
  const options: DayOption[] = [];
  for (let offset = -3; offset <= 3; offset += 1) {
    const d = addDays(today, offset);
    options.push({
      key: toDateKey(d),
      dayLabel: offset === 0 ? 'Hari Ini' : DAY_LABELS[d.getDay()],
      dateLabel: `${d.getDate()} ${MONTH_LABELS[d.getMonth()]}`,
      isToday: offset === 0,
    });
  }
  return options;
};
