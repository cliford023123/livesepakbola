import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cardStyle, colors, font, radius, spacing } from '../constants/theme';
import type { Match } from '../types/football';
import { formatDateLabel } from '../utils/date';
import { isLiveStatus, statusLabel } from '../utils/status';
import { TeamBadge } from './TeamBadge';

interface Props {
  match: Match;
  onPress: () => void;
  /** Tampilkan label tanggal (untuk daftar lintas hari). */
  showDate?: boolean;
}

/** Kartu pertandingan untuk semua daftar (Home, Matches, Liga, Tim). */
export function MatchCard({ match, onPress, showDate = false }: Props): React.JSX.Element {
  const live = isLiveStatus(match.status);
  const finished = match.status === 'full_time';
  const showScore = (live || finished) && match.score !== undefined;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {/* Baris liga + status */}
      <View style={styles.topRow}>
        <Text style={styles.league} numberOfLines={1}>
          {match.leagueName} · {match.round}
        </Text>
        <View style={[styles.statusChip, live && styles.statusChipLive]}>
          {live && <View style={styles.liveDot} />}
          <Text style={[styles.statusText, live && styles.statusTextLive]}>
            {live ? `LIVE ${statusLabel(match)}` : statusLabel(match)}
          </Text>
        </View>
      </View>

      {/* Tim & skor */}
      <View style={styles.teamsBlock}>
        <View style={styles.teamRow}>
          <TeamBadge team={match.homeTeam} size={28} />
          <Text style={styles.teamName} numberOfLines={1}>
            {match.homeTeam.name}
          </Text>
          {showScore && <Text style={styles.score}>{match.score?.home}</Text>}
        </View>
        <View style={styles.teamRow}>
          <TeamBadge team={match.awayTeam} size={28} />
          <Text style={styles.teamName} numberOfLines={1}>
            {match.awayTeam.name}
          </Text>
          {showScore && <Text style={styles.score}>{match.score?.away}</Text>}
        </View>
      </View>

      {/* Baris bawah: tanggal + indikator tautan legal */}
      {(showDate || match.hasLegalStream) && (
        <View style={styles.bottomRow}>
          {showDate ? (
            <Text style={styles.dateLabel}>{formatDateLabel(match.kickoffIso)}</Text>
          ) : (
            <View />
          )}
          {match.hasLegalStream && (
            <View style={styles.legalChip}>
              <Text style={styles.legalChipText}>Tautan legal tersedia</Text>
            </View>
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  pressed: {
    opacity: 0.8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(3),
  },
  league: {
    flex: 1,
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '600',
    marginRight: spacing(2),
  },
  statusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(2.5),
    paddingVertical: spacing(1),
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
  },
  statusChipLive: {
    backgroundColor: colors.liveDim,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.live,
    marginRight: spacing(1.5),
  },
  statusText: {
    color: colors.text,
    fontSize: font.xs,
    fontWeight: '700',
  },
  statusTextLive: {
    color: colors.live,
  },
  teamsBlock: {
    gap: spacing(2),
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
  },
  teamName: {
    flex: 1,
    color: colors.text,
    fontSize: font.md,
    fontWeight: '600',
  },
  score: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
    minWidth: 22,
    textAlign: 'right',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing(3),
  },
  dateLabel: {
    color: colors.textFaint,
    fontSize: font.xs,
    fontWeight: '600',
  },
  legalChip: {
    paddingHorizontal: spacing(2.5),
    paddingVertical: spacing(1),
    borderRadius: radius.pill,
    backgroundColor: colors.primaryDim,
  },
  legalChipText: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '700',
  },
});
