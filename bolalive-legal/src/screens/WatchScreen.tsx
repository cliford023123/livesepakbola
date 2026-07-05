import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { LegalWatchCard } from '../components/LegalWatchCard';
import { LoadingState } from '../components/LoadingState';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootNavigation } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import { getLegalStreamsByMatch } from '../services/legalStreamService';
import type { LegalStreamSource, Match } from '../types/football';
import { addDays, formatKickoff, toDateKey } from '../utils/date';
import { isLiveStatus } from '../utils/status';

interface WatchEntry {
  match: Match;
  sources: LegalStreamSource[];
}

const NO_LEGAL_SOURCE_MESSAGE =
  'Belum ada link nonton legal gratis untuk pertandingan ini. ' +
  'Anda tetap bisa mengikuti live score dan statistik pertandingan di aplikasi.';

/** Kumpulkan pertandingan hari ini + 3 hari ke depan beserta sumber legalnya. */
const loadWatchEntries = async (): Promise<WatchEntry[]> => {
  const dayKeys = [0, 1, 2, 3].map((offset) => toDateKey(addDays(new Date(), offset)));
  const perDay = await Promise.all(dayKeys.map((key) => footballApi.getMatchesByDate(key)));
  const matches = perDay
    .flat()
    .filter((m) => m.status === 'scheduled' || isLiveStatus(m.status))
    .sort((a, b) => new Date(a.kickoffIso).getTime() - new Date(b.kickoffIso).getTime());

  const sourcesPerMatch = await Promise.all(matches.map((m) => getLegalStreamsByMatch(m.id)));
  return matches.map((match, index) => ({ match, sources: sourcesPerMatch[index] }));
};

/**
 * Layar "Nonton Legal" — HANYA menampilkan sumber resmi/berlisensi
 * yang sudah lolos validasi. Tidak ada pencarian ke situs tidak resmi.
 */
export function WatchScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const { data: entries, loading, error } = useAsync(loadWatchEntries, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Nonton Legal</Text>

      {loading && <LoadingState />}
      {error !== undefined && !loading && (
        <EmptyState icon="⚠️" title="Gagal memuat sumber siaran" message={error} />
      )}

      {entries !== undefined && !loading && (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.disclaimer}>
            <Text style={styles.disclaimerTitle}>Hanya sumber resmi</Text>
            <Text style={styles.disclaimerText}>
              Halaman ini hanya menampilkan platform legal pemegang hak siar. Aplikasi tidak
              menyediakan, mencari, atau mengarahkan ke situs streaming tidak resmi.
            </Text>
          </View>

          {entries.length === 0 && (
            <EmptyState
              icon="📺"
              title="Belum ada jadwal siaran"
              message="Tidak ada pertandingan dalam beberapa hari ke depan."
            />
          )}

          {entries.map(({ match, sources }) => (
            <View key={match.id} style={styles.matchBlock}>
              <Pressable
                onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                style={({ pressed }) => [styles.matchHeader, pressed && styles.pressed]}
              >
                <View style={styles.matchHeaderText}>
                  <Text style={styles.matchName} numberOfLines={1}>
                    {match.homeTeam.name} vs {match.awayTeam.name}
                  </Text>
                  <Text style={styles.matchMeta}>
                    {match.leagueName} · {formatKickoff(match.kickoffIso)}
                    {isLiveStatus(match.status) ? '  ·  LIVE' : ''}
                  </Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>

              {sources.length > 0 ? (
                sources.map((source) => (
                  <LegalWatchCard key={source.id} source={source} />
                ))
              ) : (
                <View style={styles.noSourceCard}>
                  <Text style={styles.noSourceText}>{NO_LEGAL_SOURCE_MESSAGE}</Text>
                </View>
              )}
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '900',
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(3),
  },
  content: {
    paddingBottom: spacing(8),
  },
  disclaimer: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(4),
    borderColor: colors.primary,
    backgroundColor: colors.primaryDim,
  },
  disclaimerTitle: {
    color: colors.primary,
    fontSize: font.sm,
    fontWeight: '800',
    marginBottom: spacing(1),
  },
  disclaimerText: {
    color: colors.text,
    fontSize: font.xs,
    lineHeight: 17,
  },
  matchBlock: {
    marginBottom: spacing(4),
  },
  matchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(4),
    marginBottom: spacing(2),
  },
  pressed: {
    opacity: 0.7,
  },
  matchHeaderText: {
    flex: 1,
  },
  matchName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '800',
  },
  matchMeta: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  chevron: {
    color: colors.textFaint,
    fontSize: font.xl,
    fontWeight: '300',
  },
  noSourceCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    borderStyle: 'dashed',
  },
  noSourceText: {
    color: colors.textMuted,
    fontSize: font.sm,
    lineHeight: 20,
  },
});
