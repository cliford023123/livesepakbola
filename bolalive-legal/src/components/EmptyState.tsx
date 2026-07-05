import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../constants/theme';

interface Props {
  title: string;
  message?: string;
  icon?: string;
}

/** Tampilan saat data kosong (bukan error). */
export function EmptyState({ title, message, icon = '📭' }: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {message !== undefined && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing(8),
    paddingHorizontal: spacing(8),
  },
  icon: {
    fontSize: 34,
    marginBottom: spacing(3),
  },
  title: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: colors.textMuted,
    fontSize: font.sm,
    textAlign: 'center',
    marginTop: spacing(2),
    lineHeight: 20,
  },
});
