import React from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text } from 'react-native';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import type { NewsItem } from '../types/football';
import { formatDateLabel } from '../utils/date';

interface Props {
  item: NewsItem;
}

/** Kartu berita/highlight dari sumber resmi. */
export function NewsCard({ item }: Props): React.JSX.Element {
  const openSource = (): void => {
    Linking.openURL(item.officialUrl).catch(() => {
      Alert.alert('Gagal membuka tautan', 'Tautan sumber resmi tidak dapat dibuka.');
    });
  };

  return (
    <Pressable onPress={openSource} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Text style={styles.meta}>
        {item.sourceName} · {formatDateLabel(item.publishedAtIso)}
      </Text>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.summary} numberOfLines={2}>
        {item.summary}
      </Text>
      <Text style={styles.link}>Baca di sumber resmi →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    marginBottom: spacing(3),
  },
  pressed: {
    opacity: 0.8,
  },
  meta: {
    color: colors.textFaint,
    fontSize: font.xs,
    fontWeight: '600',
    marginBottom: spacing(1.5),
  },
  title: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '700',
    lineHeight: 21,
  },
  summary: {
    color: colors.textMuted,
    fontSize: font.sm,
    marginTop: spacing(1.5),
    lineHeight: 19,
  },
  link: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '700',
    marginTop: spacing(2.5),
  },
});
