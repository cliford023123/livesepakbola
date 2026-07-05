import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, font, spacing } from '../constants/theme';

interface Props {
  message?: string;
}

/** Indikator loading standar aplikasi. */
export function LoadingState({ message = 'Memuat data…' }: Props): React.JSX.Element {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing(10),
    gap: spacing(3),
  },
  message: {
    color: colors.textMuted,
    fontSize: font.sm,
  },
});
