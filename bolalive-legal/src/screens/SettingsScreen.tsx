import Constants from 'expo-constants';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { appConfig, isMockMode } from '../constants/config';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import { getProviderName } from '../services/footballApi';
import { useFavoritesStore } from '../store/useFavoritesStore';

export function SettingsScreen(): React.JSX.Element {
  const clearAll = useFavoritesStore((s) => s.clearAll);

  const confirmClearFavorites = (): void => {
    Alert.alert('Hapus semua favorit?', 'Tindakan ini tidak dapat dibatalkan.', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => clearAll() },
    ]);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sumber Data</Text>
        <Row label="Provider" value={getProviderName()} />
        <Row label="Mode" value={isMockMode ? 'Mock (tanpa API key)' : 'API Live'} />
        <Row label="Mode sumber legal" value={appConfig.legalStreamSourceMode} />
        {isMockMode && (
          <Text style={styles.hint}>
            Untuk memakai data sungguhan, salin .env.example menjadi .env lalu isi
            FOOTBALL_API_BASE_URL dan FOOTBALL_API_KEY, kemudian restart Expo.
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Batasan Legal</Text>
        <Text style={styles.legalText}>
          BolaLive Legal hanya menampilkan tautan menonton dari platform resmi pemegang hak siar.
          Aplikasi ini tidak mencari, menyimpan, atau mengarahkan ke situs streaming ilegal,
          mirror, atau tidak resmi; tidak menyediakan fitur bypass geo-restriction; dan tidak
          menyediakan fitur unduh siaran. Jika sumber legal gratis tidak tersedia, aplikasi hanya
          menampilkan live score dan statistik.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Data Lokal</Text>
        <Pressable onPress={confirmClearFavorites} style={styles.dangerButton}>
          <Text style={styles.dangerButtonText}>Hapus Semua Favorit</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tentang</Text>
        <Row label="Aplikasi" value="BolaLive Legal" />
        <Row label="Versi" value={Constants.expoConfig?.version ?? '1.0.0'} />
      </View>
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing(4),
    paddingBottom: spacing(10),
    gap: spacing(3),
  },
  card: {
    ...cardStyle,
  },
  cardTitle: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '800',
    marginBottom: spacing(3),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing(1.5),
    gap: spacing(4),
  },
  rowLabel: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
  rowValue: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  hint: {
    color: colors.warning,
    fontSize: font.xs,
    marginTop: spacing(2),
    lineHeight: 17,
  },
  legalText: {
    color: colors.textMuted,
    fontSize: font.sm,
    lineHeight: 21,
  },
  dangerButton: {
    backgroundColor: 'rgba(255, 77, 79, 0.12)',
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 10,
    paddingVertical: spacing(2.75),
    alignItems: 'center',
  },
  dangerButtonText: {
    color: colors.danger,
    fontSize: font.sm,
    fontWeight: '800',
  },
});
