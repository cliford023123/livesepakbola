import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Chip } from '../components/Chip';
import { EmptyState } from '../components/EmptyState';
import { EventTimeline } from '../components/EventTimeline';
import { FormBadges } from '../components/FormBadges';
import { LegalWatchCard } from '../components/LegalWatchCard';
import { LineupView } from '../components/LineupView';
import { LoadingState } from '../components/LoadingState';
import { StatBar } from '../components/StatBar';
import { TeamBadge } from '../components/TeamBadge';
import { cardStyle, colors, font, radius, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootStackParamList } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import { getLegalStreamsByMatch } from '../services/legalStreamService';
import { useFavoritesStore } from '../store/useFavoritesStore';
import type { LegalStreamSource, MatchDetail } from '../types/football';
import { formatDateLabel, formatKickoff } from '../utils/date';
import { scheduleMatchReminder } from '../utils/reminders';
import { isLiveStatus, statusLabel, statusLongLabel } from '../utils/status';

type Props = NativeStackScreenProps<RootStackParamList, 'MatchDetail'>;

type TabKey = 'stats' | 'lineup' | 'events' | 'h2h';

const NO_FREE_LEGAL_MESSAGE = 'Link nonton legal gratis belum tersedia untuk wilayah Anda.';

interface DetailBundle {
  detail: MatchDetail;
  legalSources: LegalStreamSource[];
}

export function MatchDetailScreen({ route }: Props): React.JSX.Element {
  const { matchId } = route.params;
  const [tab, setTab] = useState<TabKey>('stats');
  const isMatchFavorite = useFavoritesStore((s) => s.isMatchFavorite(matchId));
  const toggleMatch = useFavoritesStore((s) => s.toggleMatch);

  const { data, loading, error } = useAsync<DetailBundle>(async () => {
    const [detail, legalSources] = await Promise.all([
      footballApi.getMatchDetail(matchId),
      getLegalStreamsByMatch(matchId),
    ]);
    return { detail, legalSources };
  }, [matchId]);

  if (loading) return <LoadingState message="Memuat detail pertandingan…" />;
  if (error !== undefined || data === undefined) {
    return <EmptyState icon="⚠️" title="Gagal memuat detail" message={error} />;
  }

  const { detail, legalSources } = data;
  const live = isLiveStatus(detail.status);
  const showScore = detail.score !== undefined;
  const matchLabel = `${detail.homeTeam.shortName} vs ${detail.awayTeam.shortName}`;

  const onToggleFavorite = (): void => {
    toggleMatch({
      id: detail.id,
      label: `${detail.homeTeam.name} vs ${detail.awayTeam.name}`,
      leagueName: detail.leagueName,
      kickoffIso: detail.kickoffIso,
    });
  };

  const onSetReminder = async (): Promise<void> => {
    const ok = await scheduleMatchReminder(
      `${detail.homeTeam.name} vs ${detail.awayTeam.name}`,
      detail.kickoffIso,
    );
    Alert.alert(
      ok ? 'Reminder diatur' : 'Reminder tidak tersedia',
      ok
        ? 'Anda akan diingatkan 15 menit sebelum kick-off.'
        : 'Perangkat/lingkungan ini tidak mendukung notifikasi lokal, atau pertandingan sudah terlalu dekat.',
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header skor */}
      <View style={styles.scoreCard}>
        <Text style={styles.competition}>
          {detail.leagueName} · {detail.round}
        </Text>

        <View style={styles.scoreRow}>
          <View style={styles.teamCol}>
            <TeamBadge team={detail.homeTeam} size={52} />
            <Text style={styles.teamColName} numberOfLines={2}>
              {detail.homeTeam.name}
            </Text>
          </View>

          <View style={styles.centerCol}>
            {showScore ? (
              <Text style={styles.bigScore}>
                {detail.score?.home} - {detail.score?.away}
              </Text>
            ) : (
              <Text style={styles.kickoffTime}>{statusLabel(detail)}</Text>
            )}
            <View style={[styles.statusPill, live && styles.statusPillLive]}>
              <Text style={[styles.statusPillText, live && styles.statusPillTextLive]}>
                {live ? `LIVE ${statusLabel(detail)}` : statusLongLabel(detail.status)}
              </Text>
            </View>
          </View>

          <View style={styles.teamCol}>
            <TeamBadge team={detail.awayTeam} size={52} />
            <Text style={styles.teamColName} numberOfLines={2}>
              {detail.awayTeam.name}
            </Text>
          </View>
        </View>

        {/* Aksi favorit + reminder */}
        <View style={styles.actionsRow}>
          <Pressable onPress={onToggleFavorite} style={styles.actionButton}>
            <Ionicons
              name={isMatchFavorite ? 'star' : 'star-outline'}
              size={16}
              color={isMatchFavorite ? colors.warning : colors.textMuted}
            />
            <Text style={styles.actionText}>{isMatchFavorite ? 'Favorit' : 'Simpan'}</Text>
          </Pressable>
          {detail.status === 'scheduled' && (
            <Pressable onPress={() => void onSetReminder()} style={styles.actionButton}>
              <Ionicons name="alarm-outline" size={16} color={colors.textMuted} />
              <Text style={styles.actionText}>Ingatkan</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Info pertandingan */}
      <View style={styles.infoCard}>
        <InfoRow label="Kick-off" value={formatKickoff(detail.kickoffIso)} />
        {detail.venue !== undefined && <InfoRow label="Stadion" value={detail.venue} />}
        {detail.referee !== undefined && <InfoRow label="Wasit" value={detail.referee} />}
        <InfoRow label="Kompetisi" value={detail.leagueName} />
        <InfoRow label="Ronde" value={detail.round} />
      </View>

      {/* Form 5 laga terakhir */}
      {(detail.homeForm.length > 0 || detail.awayForm.length > 0) && (
        <View style={styles.infoCard}>
          <Text style={styles.blockTitle}>Form 5 Laga Terakhir</Text>
          {detail.homeForm.length > 0 && (
            <View style={styles.formRow}>
              <FormBadges label={detail.homeTeam.shortName} form={detail.homeForm} />
            </View>
          )}
          {detail.awayForm.length > 0 && (
            <View style={styles.formRow}>
              <FormBadges label={detail.awayTeam.shortName} form={detail.awayForm} />
            </View>
          )}
        </View>
      )}

      {/* Nonton legal */}
      <Text style={styles.sectionTitle}>Nonton Legal</Text>
      {legalSources.length > 0 ? (
        legalSources.map((source) => <LegalWatchCard key={source.id} source={source} />)
      ) : (
        <View style={styles.noLegalCard}>
          <Text style={styles.noLegalText}>{NO_FREE_LEGAL_MESSAGE}</Text>
          <Text style={styles.noLegalSubtext}>
            Anda tetap bisa mengikuti live score dan statistik pertandingan di aplikasi.
          </Text>
        </View>
      )}

      {/* Tab detail */}
      <View style={styles.tabRow}>
        <Chip label="Statistik" active={tab === 'stats'} onPress={() => setTab('stats')} />
        <Chip label="Line-up" active={tab === 'lineup'} onPress={() => setTab('lineup')} />
        <Chip label="Event" active={tab === 'events'} onPress={() => setTab('events')} />
        <Chip label="H2H" active={tab === 'h2h'} onPress={() => setTab('h2h')} />
      </View>

      <View style={styles.tabContent}>
        {tab === 'stats' &&
          (detail.statistics !== undefined ? (
            <View style={styles.statsCard}>
              <View style={styles.statsLegend}>
                <Text style={styles.legendHome}>{detail.homeTeam.shortName}</Text>
                <Text style={styles.legendAway}>{detail.awayTeam.shortName}</Text>
              </View>
              {detail.statistics.stats.map((stat) => (
                <StatBar key={stat.key} stat={stat} />
              ))}
            </View>
          ) : (
            <EmptyState
              icon="📊"
              title="Statistik belum tersedia"
              message="Statistik akan muncul saat pertandingan berlangsung atau selesai."
            />
          ))}

        {tab === 'lineup' &&
          (detail.lineups.length > 0 ? (
            <LineupView
              lineups={detail.lineups}
              homeTeam={detail.homeTeam}
              awayTeam={detail.awayTeam}
            />
          ) : (
            <EmptyState
              icon="📋"
              title="Line-up belum diumumkan"
              message="Susunan pemain biasanya tersedia mendekati kick-off."
            />
          ))}

        {tab === 'events' &&
          (detail.events.length > 0 ? (
            <EventTimeline events={detail.events} homeTeamId={detail.homeTeam.id} />
          ) : (
            <EmptyState
              icon="⚽"
              title="Belum ada event"
              message="Gol, kartu, dan pergantian pemain akan tampil di sini."
            />
          ))}

        {tab === 'h2h' &&
          (detail.headToHead.length > 0 ? (
            <View style={styles.statsCard}>
              {detail.headToHead.map((h2h) => (
                <View key={h2h.id} style={styles.h2hRow}>
                  <Text style={styles.h2hDate}>{formatDateLabel(h2h.kickoffIso)}</Text>
                  <Text style={styles.h2hTeams} numberOfLines={1}>
                    {h2h.homeTeam.shortName} vs {h2h.awayTeam.shortName}
                  </Text>
                  <Text style={styles.h2hScore}>
                    {h2h.score !== undefined ? `${h2h.score.home} - ${h2h.score.away}` : '-'}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <EmptyState
              icon="🔁"
              title="Belum ada riwayat pertemuan"
              message={`Data head-to-head ${matchLabel} tidak tersedia.`}
            />
          ))}
      </View>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingVertical: spacing(4),
    paddingBottom: spacing(10),
  },
  scoreCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  competition: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing(3),
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  teamCol: {
    flex: 1,
    alignItems: 'center',
    gap: spacing(2),
  },
  teamColName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
    textAlign: 'center',
  },
  centerCol: {
    flex: 1.2,
    alignItems: 'center',
    gap: spacing(2),
    paddingTop: spacing(2),
  },
  bigScore: {
    color: colors.text,
    fontSize: font.xxl,
    fontWeight: '900',
  },
  kickoffTime: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '800',
  },
  statusPill: {
    paddingHorizontal: spacing(2.5),
    paddingVertical: spacing(1),
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
  },
  statusPillLive: {
    backgroundColor: colors.liveDim,
  },
  statusPillText: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '700',
  },
  statusPillTextLive: {
    color: colors.live,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing(3),
    marginTop: spacing(4),
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.5),
    paddingHorizontal: spacing(3.5),
    paddingVertical: spacing(2),
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionText: {
    color: colors.text,
    fontSize: font.xs,
    fontWeight: '700',
  },
  infoCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing(1.5),
    gap: spacing(4),
  },
  infoLabel: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  infoValue: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  blockTitle: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '800',
    marginBottom: spacing(3),
  },
  formRow: {
    marginBottom: spacing(2),
  },
  sectionTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
    paddingHorizontal: spacing(4),
    marginTop: spacing(2),
    marginBottom: spacing(3),
  },
  noLegalCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    borderStyle: 'dashed',
  },
  noLegalText: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
  },
  noLegalSubtext: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: spacing(1.5),
    lineHeight: 17,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing(4),
    marginTop: spacing(4),
    marginBottom: spacing(3),
  },
  tabContent: {
    paddingHorizontal: spacing(4),
  },
  statsCard: {
    ...cardStyle,
  },
  statsLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing(3),
  },
  legendHome: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
  },
  legendAway: {
    color: colors.accentBlue,
    fontSize: font.xs,
    fontWeight: '800',
  },
  h2hRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(2.5),
    gap: spacing(3),
  },
  h2hDate: {
    color: colors.textFaint,
    fontSize: font.xs,
    width: 76,
  },
  h2hTeams: {
    flex: 1,
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
  },
  h2hScore: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '800',
  },
});
