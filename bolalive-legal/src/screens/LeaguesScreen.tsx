import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../components/EmptyState';
import { LeagueCard } from '../components/LeagueCard';
import { LoadingState } from '../components/LoadingState';
import { colors, font, spacing } from '../constants/theme';
import { useAsync } from '../hooks/useAsync';
import type { RootNavigation } from '../navigation/types';
import * as footballApi from '../services/footballApi';

/** Daftar semua liga. */
export function LeaguesScreen(): React.JSX.Element {
  const navigation = useNavigation<RootNavigation>();
  const { data: leagues, loading, error, reload } = useAsync(() => footballApi.getLeagues(), []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Liga</Text>

      {loading && <LoadingState />}
      {error !== undefined && !loading && (
        <EmptyState icon="⚠️" title="Gagal memuat liga" message={error} />
      )}
      {!loading && error === undefined && (
        <FlatList
          data={leagues ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <LeagueCard
              league={item}
              onPress={() => navigation.navigate('LeagueDetail', { leagueId: item.id })}
            />
          )}
          onRefresh={reload}
          refreshing={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<EmptyState icon="🏆" title="Belum ada liga" />}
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
  listContent: {
    paddingBottom: spacing(8),
    flexGrow: 1,
  },
});
