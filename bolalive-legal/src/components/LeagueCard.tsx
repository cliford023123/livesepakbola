import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cardStyle, colors, font, radius, spacing } from '../constants/theme';
import type { League } from '../types/football';
import { initials } from '../utils/format';

interface Props {
  league: League;
  onPress: () => void;
  /** 'tile' untuk carousel horizontal, 'row' untuk daftar vertikal. */
  variant?: 'tile' | 'row';
}

export function LeagueCard({ league, onPress, variant = 'row' }: Props): React.JSX.Element {
  const badge = (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{initials(league.name)}</Text>
    </View>
  );

  if (variant === 'tile') {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.tile, pressed && styles.pressed]}>
        {badge}
        <Text style={styles.tileName} numberOfLines={2}>
          {league.name}
        </Text>
        <Text style={styles.country} numberOfLines={1}>
          {league.country}
        </Text>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      {badge}
      <View style={styles.rowText}>
        <Text style={styles.rowName} numberOfLines={1}>
          {league.name}
        </Text>
        <Text style={styles.country} numberOfLines={1}>
          {league.country} · {league.season}
        </Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.8,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: font.sm,
  },
  tile: {
    ...cardStyle,
    width: 132,
    marginRight: spacing(3),
    alignItems: 'flex-start',
    gap: spacing(2),
  },
  tileName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '700',
  },
  row: {
    ...cardStyle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  rowText: {
    flex: 1,
  },
  rowName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
  },
  country: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  chevron: {
    color: colors.textFaint,
    fontSize: font.xl,
    fontWeight: '300',
  },
});
