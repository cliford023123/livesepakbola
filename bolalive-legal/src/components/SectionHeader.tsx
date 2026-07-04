import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../constants/theme';

interface Props {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Judul seksi dengan aksi opsional di kanan ("Lihat Semua", dsb.). */
export function SectionHeader({ title, actionLabel, onAction }: Props): React.JSX.Element {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel !== undefined && onAction !== undefined && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing(5),
    marginBottom: spacing(3),
    paddingHorizontal: spacing(4),
  },
  title: {
    color: colors.text,
    fontSize: font.lg,
    fontWeight: '800',
  },
  action: {
    color: colors.primary,
    fontSize: font.sm,
    fontWeight: '600',
  },
});
