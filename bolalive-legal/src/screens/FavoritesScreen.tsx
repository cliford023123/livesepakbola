import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import type { RootNavigation } from '../navigation/types';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { formatKickoff } from '../utils/date';
import { initials } from '../utils/format';
import { scheduleMatchReminder } from '../utils/reminders';

/** Favorit tersimpan lokal (AsyncStorage) — tim, liga, pertandingan. */
export function FavoritesScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const teams = useFavoritesStore((s) => s.teams);
  const leagues = useFavoritesStore((s) => s.leagues);
  const matches = useFavoritesStore((s) => s.matches);

  const isEmpty = teams.length === 0 && leagues.length === 0 && matches.length === 0;

  const onRemind = async (label: string, kickoffIso: string): Promise<void> => {
    const ok = await scheduleMatchReminder(label, kickoffIso);
    Alert.alert(
      ok ? 'Reminder diatur' : 'Reminder tidak tersedia',
      ok
        ? 'Anda akan diingatkan 15 menit sebelum kick-off.'
        : 'Notifikasi tidak didukung di lingkungan ini, atau pertandingan sudah dimulai.',
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Favorit</Text>

      {isEmpty ? (
        <EmptyState
          icon="⭐"
          title="Belum ada favorit"
          message="Simpan tim, liga, atau pertandingan dari halaman detailnya, lalu semuanya muncul di sini."
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {teams.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Tim</Text>
              {teams.map((team) => (
                <Pressable
                  key={team.id}
                  onPress={() => navigation.navigate('TeamDetail', { teamId: team.id })}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: team.primaryColor ?? colors.surfaceAlt },
                    ]}
                  >
                    <Text style={styles.badgeText}>{team.shortName.slice(0, 3)}</Text>
                  </View>
                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{team.name}</Text>
                    <Text style={styles.rowMeta}>{team.country}</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </>
          )}

          {leagues.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Liga</Text>
              {leagues.map((league) => (
                <Pressable
                  key={league.id}
                  onPress={() => navigation.navigate('LeagueDetail', { leagueId: league.id })}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                  <View style={styles.badge}>
                    <Text style={styles.badgeTextAccent}>{initials(league.name)}</Text>
                  </View>
                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{league.name}</Text>
                    <Text style={styles.rowMeta}>{league.country}</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </>
          )}

          {matches.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pertandingan</Text>
              {matches.map((match) => (
                <Pressable
                  key={match.id}
                  onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                  style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                >
                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{match.label}</Text>
                    <Text style={styles.rowMeta}>
                      {match.leagueName} · {formatKickoff(match.kickoffIso)}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => void onRemind(match.label, match.kickoffIso)}
                    hitSlop={8}
                    style={styles.remindButton}
                  >
                    <Ionicons name="alarm-outline" size={18} color={colors.primary} />
                  </Pressable>
                </Pressable>
              ))}
            </>
          )}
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
  row: {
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
  badge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    color: colors.white,
    fontSize: font.xs,
    fontWeight: '800',
  },
  badgeTextAccent: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  rowMeta: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  chevron: {
    color: colors.textFaint,
    fontSize: font.xl,
    fontWeight: '300',
  },
  remindButton: {
    padding: spacing(2),
  },
});
