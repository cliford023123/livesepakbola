import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip } from '../components/Chip';
import { EmptyState } from '../components/EmptyState';
import { LeagueCard } from '../components/LeagueCard';
import { LoadingState } from '../components/LoadingState';
import { MatchCard } from '../components/MatchCard';
import { NewsCard } from '../components/NewsCard';
import { SectionHeader } from '../components/SectionHeader';
import { isMockMode } from '../constants/config';
import { colors, font, radius, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import * as footballApi from '../services/footballApi';
import type { Match } from '../types/football';
import { addDays, toDateKey } from '../utils/date';
import type { RootNavigation } from '../navigation/types';

interface HomeData {
  liveMatches: Match[];
  upcomingMatches: Match[];
  leagues: Awaited<ReturnType<typeof footballApi.getLeagues>>;
  news: Awaited<ReturnType<typeof footballApi.getNews>>;
}

const loadHomeData = async (): Promise<HomeData> => {
  const tomorrowKey = toDateKey(addDays(new Date(), 1));
  const [liveMatches, todayMatches, tomorrowMatches, leagues, news] = await Promise.all([
    footballApi.getLiveMatches(),
    footballApi.getTodayMatches(),
    footballApi.getMatchesByDate(tomorrowKey),
    footballApi.getLeagues(),
    footballApi.getNews(),
  ]);
  const upcomingMatches = [...todayMatches, ...tomorrowMatches]
    .filter((m) => m.status === 'scheduled')
    .slice(0, 6);
  return { liveMatches, upcomingMatches, leagues, news };
};

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const { data, loading, error, reload } = useAsync(loadHomeData, []);
  const [leagueFilter, setLeagueFilter] = useState<string | null>(null);

  const popularLeagues = useMemo(
    () => (data?.leagues ?? []).filter((l) => l.isPopular),
    [data?.leagues],
  );

  const filterMatches = (matches: Match[]): Match[] =>
    leagueFilter === null ? matches : matches.filter((m) => m.leagueId === leagueFilter);

  const openMatch = (matchId: string): void => navigation.navigate('MatchDetail', { matchId });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>
            BolaLive <Text style={styles.appNameAccent}>Legal</Text>
          </Text>
          <Text style={styles.tagline}>Jadwal, live score & nonton resmi</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable onPress={() => navigation.navigate('Search')} hitSlop={8} style={styles.iconButton}>
            <Ionicons name="search" size={20} color={colors.text} />
          </Pressable>
          <Pressable onPress={() => navigation.navigate('Settings')} hitSlop={8} style={styles.iconButton}>
            <Ionicons name="settings-outline" size={20} color={colors.text} />
          </Pressable>
        </View>
      </View>

      {loading && <LoadingState />}
      {error !== undefined && !loading && (
        <EmptyState icon="⚠️" title="Gagal memuat data" message={error} />
      )}

      {data !== undefined && !loading && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={false} onRefresh={reload} tintColor={colors.primary} />
          }
          contentContainerStyle={styles.scrollContent}
        >
          {isMockMode && (
            <View style={styles.mockBanner}>
              <Text style={styles.mockBannerText}>
                Mode Mock Data aktif — isi API key di .env untuk data sungguhan.
              </Text>
            </View>
          )}

          {/* Filter liga */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            <Chip label="Semua" active={leagueFilter === null} onPress={() => setLeagueFilter(null)} />
            {popularLeagues.map((league) => (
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

          {/* Live sekarang */}
          <SectionHeader
            title="🔴 Sedang Live"
            actionLabel="Semua Jadwal"
            onAction={() => navigation.navigate('MainTabs')}
          />
          {filterMatches(data.liveMatches).length === 0 ? (
            <Text style={styles.inlineEmpty}>Tidak ada pertandingan live saat ini.</Text>
          ) : (
            filterMatches(data.liveMatches).map((match) => (
              <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} />
            ))
          )}

          {/* Jadwal terdekat */}
          <SectionHeader title="Jadwal Terdekat" />
          {filterMatches(data.upcomingMatches).length === 0 ? (
            <Text style={styles.inlineEmpty}>Tidak ada jadwal terdekat untuk filter ini.</Text>
          ) : (
            filterMatches(data.upcomingMatches).map((match) => (
              <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} showDate />
            ))
          )}

          {/* Liga populer */}
          <SectionHeader title="Liga Populer" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.leagueRow}
          >
            {popularLeagues.map((league) => (
              <LeagueCard
                key={league.id}
                league={league}
                variant="tile"
                onPress={() => navigation.navigate('LeagueDetail', { leagueId: league.id })}
              />
            ))}
          </ScrollView>

          {/* Berita resmi */}
          <SectionHeader title="Berita & Highlight Resmi" />
          {data.news.map((item) => (
            <NewsCard key={item.id} item={item} />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(3),
  },
  appName: {
    color: colors.text,
    fontSize: font.xl,
    fontWeight: '900',
  },
  appNameAccent: {
    color: colors.primary,
  },
  tagline: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing(2),
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: spacing(8),
  },
  mockBanner: {
    marginHorizontal: spacing(4),
    marginBottom: spacing(2),
    backgroundColor: colors.warningDim,
    borderRadius: radius.md,
    padding: spacing(2.5),
  },
  mockBannerText: {
    color: colors.warning,
    fontSize: font.xs,
    fontWeight: '600',
  },
  filterRow: {
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(2),
  },
  inlineEmpty: {
    color: colors.textMuted,
    fontSize: font.sm,
    paddingHorizontal: spacing(4),
    paddingBottom: spacing(2),
  },
  leagueRow: {
    paddingHorizontal: spacing(4),
  },
});
