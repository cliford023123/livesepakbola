import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { MatchCard } from '../components/MatchCard';
import { TeamBadge } from '../components/TeamBadge';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootNavigation, RootStackParamList } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import { useFavoritesStore } from '../store/useFavoritesStore';

type Props = NativeStackScreenProps<RootStackParamList, 'TeamDetail'>;

export function TeamDetailScreen({ route }: Props): React.JSX.Element {
  const { teamId } = route.params;
  const navigation = useNavigation<RootNavigation>();

  const isTeamFavorite = useFavoritesStore((s) => s.isTeamFavorite(teamId));
  const toggleTeam = useFavoritesStore((s) => s.toggleTeam);

  const { data, loading, error } = useAsync(() => footballApi.getTeamDetail(teamId), [teamId]);

  if (loading) return <LoadingState message="Memuat data tim…" />;
  if (error !== undefined || data === undefined) {
    return <EmptyState icon="⚠️" title="Gagal memuat tim" message={error} />;
  }

  const { team, squad, nextMatches, recentMatches, seasonStats } = data;
  const openMatch = (matchId: string): void => navigation.navigate('MatchDetail', { matchId });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Profil klub */}
      <View style={styles.profileCard}>
        <TeamBadge team={team} size={64} />
        <View style={styles.profileText}>
          <Text style={styles.teamName}>{team.name}</Text>
          <Text style={styles.teamMeta}>{team.country}</Text>
          {team.stadium !== undefined && <Text style={styles.teamMeta}>🏟 {team.stadium}</Text>}
          {team.coach !== undefined && <Text style={styles.teamMeta}>Pelatih: {team.coach}</Text>}
          {team.foundedYear !== undefined && (
            <Text style={styles.teamMeta}>Berdiri: {team.foundedYear}</Text>
          )}
        </View>
        <Pressable onPress={() => toggleTeam(team)} hitSlop={8} style={styles.favButton}>
          <Ionicons
            name={isTeamFavorite ? 'star' : 'star-outline'}
            size={24}
            color={isTeamFavorite ? colors.warning : colors.textMuted}
          />
        </Pressable>
      </View>

      {/* Statistik musim */}
      {seasonStats !== undefined && (
        <View style={styles.statsCard}>
          <Text style={styles.blockTitle}>Statistik Musim Ini</Text>
          <View style={styles.statsRow}>
            <StatBox label="Main" value={seasonStats.played} />
            <StatBox label="Menang" value={seasonStats.won} />
            <StatBox label="Seri" value={seasonStats.draw} />
            <StatBox label="Kalah" value={seasonStats.lost} />
          </View>
          <View style={styles.statsRow}>
            <StatBox label="Gol Memasukkan" value={seasonStats.goalsFor} wide />
            <StatBox label="Gol Kemasukan" value={seasonStats.goalsAgainst} wide />
          </View>
        </View>
      )}

      {/* Jadwal berikutnya */}
      <Text style={styles.sectionTitle}>Jadwal Berikutnya</Text>
      {nextMatches.length > 0 ? (
        nextMatches.map((match) => (
          <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} showDate />
        ))
      ) : (
        <Text style={styles.inlineEmpty}>Belum ada jadwal berikutnya.</Text>
      )}

      {/* Hasil terakhir */}
      <Text style={styles.sectionTitle}>Hasil Terakhir</Text>
      {recentMatches.length > 0 ? (
        recentMatches.map((match) => (
          <MatchCard key={match.id} match={match} onPress={() => openMatch(match.id)} showDate />
        ))
      ) : (
        <Text style={styles.inlineEmpty}>Belum ada hasil pertandingan.</Text>
      )}

      {/* Skuad */}
      <Text style={styles.sectionTitle}>Skuad</Text>
      {squad.length > 0 ? (
        <View style={styles.squadCard}>
          {squad.map((player) => (
            <View key={`${player.name}-${player.shirtNumber ?? 0}`} style={styles.playerRow}>
              <Text style={styles.playerNumber}>{player.shirtNumber ?? '-'}</Text>
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                {player.nationality !== undefined && (
                  <Text style={styles.playerNationality}>{player.nationality}</Text>
                )}
              </View>
              <Text style={styles.playerPosition}>{player.position}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.inlineEmpty}>Data skuad belum tersedia untuk tim ini.</Text>
      )}
    </ScrollView>
  );
}

function StatBox({
  label,
  value,
  wide = false,
}: {
  label: string;
  value: number;
  wide?: boolean;
}): React.JSX.Element {
  return (
    <View style={[styles.statBox, wide && styles.statBoxWide]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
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
  profileCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(4),
  },
  profileText: {
    flex: 1,
    gap: 2,
  },
  teamName: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '900',
  },
  teamMeta: {
    color: colors.textMuted,
    fontSize: font.xs,
  },
  favButton: {
    padding: spacing(1),
  },
  statsCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginTop: spacing(3),
  },
  blockTitle: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '800',
    marginBottom: spacing(3),
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing(2),
    marginBottom: spacing(2),
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    paddingVertical: spacing(2.5),
    alignItems: 'center',
  },
  statBoxWide: {
    flex: 1,
  },
  statValue: {
    color: colors.primary,
    fontSize: font.lg,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
    paddingHorizontal: spacing(4),
    marginTop: spacing(5),
    marginBottom: spacing(3),
  },
  inlineEmpty: {
    color: colors.textMuted,
    fontSize: font.sm,
    paddingHorizontal: spacing(4),
  },
  squadCard: {
    ...cardStyle,
    marginHorizontal: spacing(4),
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(2),
    gap: spacing(3),
  },
  playerNumber: {
    color: colors.textFaint,
    fontSize: font.sm,
    fontWeight: '700',
    width: 26,
    textAlign: 'center',
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
  },
  playerNationality: {
    color: colors.textFaint,
    fontSize: font.xs,
  },
  playerPosition: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
  },
});
