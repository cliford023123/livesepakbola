import React from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { cardStyle, colors, font, radius, spacing } from '../constants/theme';
import type { LegalAccessType, LegalStreamSource } from '../types/football';
import { formatDateLabel } from '../utils/date';
import { accessTypeLabel } from '../utils/format';

interface Props {
  source: LegalStreamSource;
  /** Nama pertandingan opsional (dipakai di layar Nonton Legal). */
  matchLabel?: string;
}

const accessColor = (type: LegalAccessType): { bg: string; fg: string } => {
  switch (type) {
    case 'free':
    case 'free_to_air':
      return { bg: colors.primaryDim, fg: colors.primary };
    case 'subscription':
      return { bg: colors.warningDim, fg: colors.warning };
    case 'login_required':
      return { bg: 'rgba(77, 159, 255, 0.14)', fg: colors.accentBlue };
  }
};

/**
 * Kartu sumber nonton resmi. Komponen ini mengasumsikan `source`
 * SUDAH lolos validateLegalSource() — jangan render sumber mentah.
 */
export function LegalWatchCard({ source, matchLabel }: Props): React.JSX.Element {
  const access = accessColor(source.accessType);

  const openOfficialSource = (): void => {
    Linking.openURL(source.officialUrl).catch(() => {
      Alert.alert('Gagal membuka tautan', 'Tautan sumber resmi tidak dapat dibuka di perangkat ini.');
    });
  };

  return (
    <View style={styles.card}>
      {matchLabel !== undefined && (
        <Text style={styles.matchLabel} numberOfLines={1}>
          {matchLabel}
        </Text>
      )}

      <View style={styles.headerRow}>
        <Text style={styles.platform} numberOfLines={1}>
          {source.platformName}
        </Text>
        <View style={[styles.accessChip, { backgroundColor: access.bg }]}>
          <Text style={[styles.accessText, { color: access.fg }]}>
            {accessTypeLabel(source.accessType)}
          </Text>
        </View>
      </View>

      <Text style={styles.metaText}>Wilayah: {source.region}</Text>
      <Text style={styles.rightsNote}>{source.rightsNote}</Text>
      <Text style={styles.verified}>
        ✓ Resmi · Diverifikasi {formatDateLabel(source.lastVerifiedAt)}
      </Text>

      <Pressable
        onPress={openOfficialSource}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Buka Sumber Resmi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  matchLabel: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '700',
    marginBottom: spacing(2),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing(2),
  },
  platform: {
    flex: 1,
    color: colors.text,
    fontSize: font.md,
    fontWeight: '800',
  },
  accessChip: {
    paddingHorizontal: spacing(2.5),
    paddingVertical: spacing(1),
    borderRadius: radius.pill,
  },
  accessText: {
    fontSize: font.xs,
    fontWeight: '700',
  },
  metaText: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: spacing(2),
  },
  rightsNote: {
    color: colors.textFaint,
    fontSize: font.xs,
    marginTop: spacing(1.5),
    lineHeight: 16,
  },
  verified: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '600',
    marginTop: spacing(2),
  },
  button: {
    marginTop: spacing(3),
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing(2.75),
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#04150D',
    fontSize: font.sm,
    fontWeight: '800',
  },
});
