import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip } from '../components/Chip';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { MatchCard } from '../components/MatchCard';
import { colors, font, radius, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootNavigation } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import { getDayOptions, toDateKey } from '../utils/date';

/** Daftar pertandingan per tanggal + filter liga. */
export function MatchesScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const dayOptions = useMemo(() => getDayOptions(), []);
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()));
  const [leagueFilter, setLeagueFilter] = useState<string | null>(null);

  const { data: matches, loading, error, reload } = useAsync(
    () => footballApi.getMatchesByDate(selectedDate),
    [selectedDate],
  );

  const leaguesInDay = useMemo(() => {
    const seen = new Map<string, string>();
    for (const m of matches ?? []) {
      seen.set(m.leagueId, m.leagueName);
    }
    return [...seen.entries()].map(([id, name]) => ({ id, name }));
  }, [matches]);

  const visibleMatches = (matches ?? []).filter(
    (m) => leagueFilter === null || m.leagueId === leagueFilter,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Pertandingan</Text>

      {/* Pemilih tanggal */}
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateRow}
        >
          {dayOptions.map((day) => {
            const active = day.key === selectedDate;
            return (
              <Pressable
                key={day.key}
                onPress={() => {
                  setSelectedDate(day.key);
                  setLeagueFilter(null);
                }}
                style={[styles.dateCell, active && styles.dateCellActive]}
              >
                <Text style={[styles.dateDay, active && styles.dateTextActive]}>{day.dayLabel}</Text>
                <Text style={[styles.dateNum, active && styles.dateTextActive]}>{day.dateLabel}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Filter liga pada tanggal terpilih */}
      {leaguesInDay.length > 1 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <Chip label="Semua Liga" active={leagueFilter === null} onPress={() => setLeagueFilter(null)} />
          {leaguesInDay.map((league) => (
            <Chip
              key={league.id}
              label={league.name}
              active={leagueFilter === league.id}
              onPress={() =>
                setLeagueFilter((current) => (current === league.id ? null : league.id))
              }
            />
          ))}
        </ScrollView>
      )}

      {loading && <LoadingState />}
      {error !== undefined && !loading && (
        <EmptyState icon="⚠️" title="Gagal memuat pertandingan" message={error} />
      )}
      {!loading && error === undefined && (
        <FlatList
          data={visibleMatches}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MatchCard
              match={item}
              onPress={() => navigation.navigate('MatchDetail', { matchId: item.id })}
            />
          )}
          contentContainerStyle={styles.listContent}
          onRefresh={reload}
          refreshing={false}
          ListEmptyComponent={
            <EmptyState
              icon="📅"
              title="Tidak ada pertandingan"
              message="Tidak ada pertandingan pada tanggal ini. Coba pilih tanggal lain."
            />
          }
        />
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
  dateRow: {
    paddingHorizontal: spacing(4),
    paddingBottom: spacing(2),
  },
  dateCell: {
    alignItems: 'center',
    paddingHorizontal: spacing(3.5),
    paddingVertical: spacing(2),
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing(2),
    minWidth: 74,
  },
  dateCellActive: {
    backgroundColor: colors.primaryDim,
    borderColor: colors.primary,
  },
  dateDay: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '700',
  },
  dateNum: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
    marginTop: 2,
  },
  dateTextActive: {
    color: colors.primary,
  },
  filterRow: {
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(2),
  },
  listContent: {
    paddingTop: spacing(2),
    paddingBottom: spacing(8),
    flexGrow: 1,
  },
});
