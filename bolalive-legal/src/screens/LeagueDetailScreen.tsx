import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Chip } from '../components/Chip';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { MatchCard } from '../components/MatchCard';
import { StandingTable } from '../components/StandingTable';
import { TeamBadge } from '../components/TeamBadge';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootNavigation, RootStackParamList } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import { useFavoritesStore } from '../store/useFavoritesStore';

type Props = NativeStackScreenProps<RootStackParamList, 'LeagueDetail'>;

type TabKey = 'fixtures' | 'results' | 'standings' | 'scorers' | 'teams';

export function LeagueDetailScreen({ route }: Props): React.JSX.Element {
  const { leagueId } = route.params;
  const navigation = useNavigation<RootNavigation>();
  const [tab, setTab] = useState<TabKey>('fixtures');

  const isLeagueFavorite = useFavoritesStore((s) => s.isLeagueFavorite(leagueId));
  const toggleLeague = useFavoritesStore((s) => s.toggleLeague);

  const { data, loading, error } = useAsync(
    () => footballApi.getLeagueDetail(leagueId),
    [leagueId],
  );

  if (loading) return <LoadingState message="Memuat data liga…" />;
  if (error !== undefined || data === undefined) {
    return <EmptyState icon="⚠️" title="Gagal memuat liga" message={error} />;
  }

  const openMatch = (matchId: string): void => navigation.navigate('MatchDetail', { matchId });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header liga */}
      <View style={styles.headerCard}>
        <View style={styles.headerText}>
          <Text style={styles.leagueName}>{data.league.name}</Text>
          <Text style={styles.leagueMeta}>
            {data.league.country} · Musim {data.league.season}
          </Text>
        </View>
        <Pressable onPress={() => toggleLeague(data.league)} hitSlop={8} style={styles.favButton}>
          <Ionicons
            name={isLeagueFavorite ? 'star' : 'star-outline'}
            size={22}
            color={isLeagueFavorite ? colors.warning : colors.textMuted}
          />
        </Pressable>
      </View>

      {/* Tab */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabRow}
      >
        <Chip label="Jadwal" active={tab === 'fixtures'} onPress={() => setTab('fixtures')} />
        <Chip label="Hasil" active={tab === 'results'} onPress={() => setTab('results')} />
        <Chip label="Klasemen" active={tab === 'standings'} onPress={() => setTab('standings')} />
        <Chip label="Top Skor" active={tab === 'scorers'} onPress={() => setTab('scorers')} />
        <Chip label="Tim" active={tab === 'teams'} onPress={() => setTab('teams')} />
      </ScrollView>

      {tab === 'fixtures' &&
        (data.fixtures.length > 0 ? (
          data.fixtures.map((match) => (
            <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} showDate />
          ))
        ) : (
          <EmptyState icon="📅" title="Tidak ada jadwal" message="Belum ada jadwal untuk liga ini." />
        ))}

      {tab === 'results' &&
        (data.results.length > 0 ? (
          data.results.map((match) => (
            <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} showDate />
          ))
        ) : (
          <EmptyState icon="🏁" title="Belum ada hasil" />
        ))}

      {tab === 'standings' &&
        (data.standings.length > 0 ? (
          <StandingTable
            standings={data.standings}
            onTeamPress={(teamId) => navigation.navigate('TeamDetail', { teamId })}
          />
        ) : (
          <EmptyState
            icon="📈"
            title="Klasemen belum tersedia"
            message="Data klasemen untuk liga ini belum tersedia di sumber data."
          />
        ))}

      {tab === 'scorers' &&
        (data.topScorers.length > 0 ? (
          <View style={styles.scorersCard}>
            {data.topScorers.map((scorer, index) => (
              <View key={`${scorer.teamId}-${scorer.playerName}`} style={styles.scorerRow}>
                <Text style={styles.scorerRank}>{index + 1}</Text>
                <View style={styles.scorerInfo}>
                  <Text style={styles.scorerName}>{scorer.playerName}</Text>
                  <Text style={styles.scorerTeam}>{scorer.teamName}</Text>
                </View>
                <Text style={styles.scorerGoals}>{scorer.goals} gol</Text>
              </View>
            ))}
          </View>
        ) : (
          <EmptyState icon="👟" title="Top skor belum tersedia" />
        ))}

      {tab === 'teams' &&
        (data.teams.length > 0 ? (
          <View style={styles.teamsGrid}>
            {data.teams.map((team) => (
              <Pressable
                key={team.id}
                onPress={() => navigation.navigate('TeamDetail', { teamId: team.id })}
                style={({ pressed }) => [styles.teamTile, pressed && styles.pressed]}
              >
                <TeamBadge team={team} size={40} />
                <Text style={styles.teamTileName} numberOfLines={2}>
                  {team.name}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : (
          <EmptyState icon="🛡" title="Daftar tim belum tersedia" />
        ))}
    </ScrollView>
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
  headerCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
  },
  leagueName: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '900',
  },
  leagueMeta: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: 2,
  },
  favButton: {
    padding: spacing(1),
  },
  tabRow: {
    paddingHorizontal: spacing(4),
    paddingBottom: spacing(3),
  },
  scorersCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
  },
  scorerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(2.5),
    gap: spacing(3),
  },
  scorerRank: {
    color: colors.primary,
    fontSize: font.md,
    fontWeight: '800',
    width: 24,
    textAlign: 'center',
  },
  scorerInfo: {
    flex: 1,
  },
  scorerName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
  },
  scorerTeam: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 1,
  },
  scorerGoals: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '800',
  },
  teamsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing(4),
    gap: spacing(3),
  },
  teamTile: {
    ...cardStyle,
    width: '47%',
    alignItems: 'center',
    gap: spacing(2),
  },
  teamTileName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
