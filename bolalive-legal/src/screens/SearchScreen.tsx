import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { LeagueCard } from '../components/LeagueCard';
import { LoadingState } from '../components/LoadingState';
import { MatchCard } from '../components/MatchCard';
import { TeamBadge } from '../components/TeamBadge';
import { cardStyle, colors, font, radius, spacing } from '../constants/theme';
import type { RootNavigation } from '../navigation/types';
import * as footballApi from '../services/footballApi';
import type { SearchResults } from '../types/football';
import { Pressable } from 'react-native';

const DEBOUNCE_MS = 350;

/** Pencarian tim, liga, pertandingan, dan pemain. */
export function SearchScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(undefined);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(undefined);
    const timer = setTimeout(() => {
      footballApi
        .searchFootball(query)
        .then((res) => {
          setResults(res);
          setLoading(false);
        })
        .catch((err: unknown) => {
          setError(err instanceof Error ? err.message : 'Pencarian gagal.');
          setLoading(false);
        });
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const hasResults =
    results !== undefined &&
    (results.teams.length > 0 ||
      results.leagues.length > 0 ||
      results.matches.length > 0 ||
      results.players.length > 0);

  return (
    <View style={styles.screen}>
      <View style={styles.searchBox}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Cari tim, liga, pertandingan, pemain…"
          placeholderTextColor={colors.textFaint}
          style={styles.input}
          autoFocus
          autoCorrect={false}
        />
      </View>

      {loading && <LoadingState message="Mencari…" />}
      {error !== undefined && !loading && (
        <EmptyState icon="⚠️" title="Pencarian gagal" message={error} />
      )}

      {!loading && error === undefined && query.trim().length < 2 && (
        <EmptyState
          icon="🔍"
          title="Mulai mencari"
          message="Ketik minimal 2 huruf untuk mencari tim, liga, pertandingan, atau pemain."
        />
      )}

      {!loading && error === undefined && query.trim().length >= 2 && !hasResults && (
        <EmptyState
          icon="🤷"
          title="Tidak ditemukan"
          message={`Tidak ada hasil untuk "${query}".`}
        />
      )}

      {!loading && hasResults && results !== undefined && (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {results.teams.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Tim</Text>
              {results.teams.map((team) => (
                <Pressable
                  key={team.id}
                  onPress={() => navigation.navigate('TeamDetail', { teamId: team.id })}
                  style={({ pressed }) => [styles.teamRow, pressed && styles.pressed]}
                >
                  <TeamBadge team={team} size={32} />
                  <View style={styles.teamRowText}>
                    <Text style={styles.teamRowName}>{team.name}</Text>
                    <Text style={styles.teamRowMeta}>{team.country}</Text>
                  </View>
                </Pressable>
              ))}
            </>
          )}

          {results.leagues.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Liga</Text>
              {results.leagues.map((league) => (
                <LeagueCard
                  key={league.id}
                  league={league}
                  onPress={() => navigation.navigate('LeagueDetail', { leagueId: league.id })}
                />
              ))}
            </>
          )}

          {results.matches.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pertandingan</Text>
              {results.matches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                  showDate
                />
              ))}
            </>
          )}

          {results.players.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pemain</Text>
              {results.players.map((player) => (
                <Pressable
                  key={`${player.teamId}-${player.name}`}
                  onPress={() => navigation.navigate('TeamDetail', { teamId: player.teamId })}
                  style={({ pressed }) => [styles.teamRow, pressed && styles.pressed]}
                >
                  <View style={styles.playerBadge}>
                    <Text style={styles.playerPosition}>{player.position}</Text>
                  </View>
                  <View style={styles.teamRowText}>
                    <Text style={styles.teamRowName}>{player.name}</Text>
                    <Text style={styles.teamRowMeta}>{player.teamName}</Text>
                  </View>
                </Pressable>
              ))}
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchBox: {
    padding: spacing(4),
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(3),
    color: colors.text,
    fontSize: font.md,
  },
  content: {
    paddingBottom: spacing(8),
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: font.sm,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    paddingHorizontal: spacing(4),
    marginTop: spacing(4),
    marginBottom: spacing(2),
  },
  teamRow: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(2.5),
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
  },
  pressed: {
    opacity: 0.8,
  },
  teamRowText: {
    flex: 1,
  },
  teamRowName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  teamRowMeta: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  playerBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerPosition: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
  },
});
