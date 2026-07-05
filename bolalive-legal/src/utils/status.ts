import type { Match, MatchStatus } from '../types/football';
import { colors } from '../constants/theme';
import { formatTime } from './date';

export const isLiveStatus = (status: MatchStatus): boolean =>
  status === 'live' || status === 'half_time';

export const isFinishedStatus = (status: MatchStatus): boolean => status === 'full_time';

/** Label pendek status untuk chip pada kartu pertandingan. */
export const statusLabel = (match: Match): string => {
  switch (match.status) {
    case 'live':
      return match.minute !== undefined ? `${match.minute}'` : 'LIVE';
    case 'half_time':
      return 'HT';
    case 'full_time':
      return 'FT';
    case 'postponed':
      return 'Ditunda';
    case 'canceled':
      return 'Dibatalkan';
    case 'scheduled':
      return formatTime(match.kickoffIso);
  }
};

export const statusLongLabel = (status: MatchStatus): string => {
  switch (status) {
    case 'live':
      return 'Sedang Berlangsung';
    case 'half_time':
      return 'Turun Minum';
    case 'full_time':
      return 'Selesai';
    case 'postponed':
      return 'Ditunda';
    case 'canceled':
      return 'Dibatalkan';
    case 'scheduled':
      return 'Terjadwal';
  }
};

export const statusColor = (status: MatchStatus): string => {
  if (isLiveStatus(status)) return colors.live;
  if (status === 'full_time') return colors.textMuted;
  if (status === 'postponed' || status === 'canceled') return colors.warning;
  return colors.text;
};
