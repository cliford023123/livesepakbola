import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../constants/theme';
import type { FormResult } from '../types/football';

interface Props {
  form: FormResult[];
  label?: string;
}

const badgeColor = (result: FormResult): string => {
  switch (result) {
    case 'W':
      return colors.primary;
    case 'D':
      return colors.warning;
    case 'L':
      return colors.danger;
  }
};

const resultLetter = (result: FormResult): string => {
  switch (result) {
    case 'W':
      return 'M';
    case 'D':
      return 'S';
    case 'L':
      return 'K';
  }
};

/** Baris form 5 laga terakhir (M=Menang, S=Seri, K=Kalah). */
export function FormBadges({ form, label }: Props): React.JSX.Element {
  return (
    <View style={styles.row}>
      {label !== undefined && <Text style={styles.label}>{label}</Text>}
      <View style={styles.badges}>
        {form.map((result, index) => (
          <View
            // eslint-disable-next-line react/no-array-index-key
            key={`${result}-${index}`}
            style={[styles.badge, { backgroundColor: badgeColor(result) }]}
          >
            <Text style={styles.badgeText}>{resultLetter(result)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.textMuted,
    fontSize: font.sm,
    fontWeight: '700',
    marginRight: spacing(3),
  },
  badges: {
    flexDirection: 'row',
    gap: spacing(1.5),
  },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#04150D',
    fontSize: font.xs,
    fontWeight: '800',
  },
});
