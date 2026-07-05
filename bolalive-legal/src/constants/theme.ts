/**
 * Tema gelap default aplikasi.
 * Aksen utama: hijau neon yang tetap kalem di atas latar gelap.
 */
export const colors = {
  background: '#0B0F14',
  surface: '#131A23',
  surfaceAlt: '#1B2432',
  border: '#243144',
  primary: '#00E58F',
  primaryDim: 'rgba(0, 229, 143, 0.12)',
  accentBlue: '#4D9FFF',
  live: '#FF5252',
  liveDim: 'rgba(255, 82, 82, 0.14)',
  warning: '#FFC53D',
  warningDim: 'rgba(255, 197, 61, 0.14)',
  danger: '#FF4D4F',
  text: '#EAF2F8',
  textMuted: '#8FA0B3',
  textFaint: '#5C6B7E',
  white: '#FFFFFF',
} as const;

export const spacing = (n: number): number => n * 4;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const font = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 22,
  xxl: 30,
} as const;

/** Style kartu standar agar konsisten di seluruh layar. */
export const cardStyle = {
  backgroundColor: colors.surface,
  borderRadius: radius.lg,
  borderWidth: 1,
  borderColor: colors.border,
  padding: spacing(4),
} as const;
