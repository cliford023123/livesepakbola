import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../constants/theme';
import type { StatLine } from '../types/football';
import { formatStatValue } from '../utils/format';

interface Props {
  stat: StatLine;
}

/** Satu baris statistik dengan bar perbandingan home vs away. */
export function StatBar({ stat }: Props): React.JSX.Element {
  const total = stat.home + stat.away;
  const homeRatio = total > 0 ? stat.home / total : 0.5;

  return (
    <View style={styles.container}>
      <View style={styles.valuesRow}>
        <Text style={styles.value}>{formatStatValue(stat.home, stat.unit)}</Text>
        <Text style={styles.label}>{stat.label}</Text>
        <Text style={styles.value}>{formatStatValue(stat.away, stat.unit)}</Text>
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barHome, { flex: Math.max(homeRatio, 0.02) }]} />
        <View style={[styles.barAway, { flex: Math.max(1 - homeRatio, 0.02) }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing(3.5),
  },
  valuesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(1.5),
  },
  value: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
    minWidth: 44,
  },
  label: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  barTrack: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: colors.surfaceAlt,
    gap: 2,
  },
  barHome: {
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  barAway: {
    backgroundColor: colors.accentBlue,
    borderRadius: 3,
  },
});
