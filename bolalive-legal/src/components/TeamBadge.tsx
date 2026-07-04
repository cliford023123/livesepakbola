import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import type { Team } from '../types/football';

interface Props {
  team: Team;
  size?: number;
}

/**
 * Badge tim: menampilkan logo bila ada URL, jika tidak memakai
 * lingkaran warna klub berisi inisial (aman offline / mock data).
 */
export function TeamBadge({ team, size = 36 }: Props): React.JSX.Element {
  const dimension = { width: size, height: size, borderRadius: size / 2 };

  if (team.logoUrl) {
    return <Image source={{ uri: team.logoUrl }} style={[styles.logo, dimension]} />;
  }

  return (
    <View
      style={[
        styles.circle,
        dimension,
        { backgroundColor: team.primaryColor ?? colors.surfaceAlt },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.34 }]} numberOfLines={1}>
        {team.shortName.slice(0, 3)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    resizeMode: 'contain',
  },
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  initials: {
    color: colors.white,
    fontWeight: '800',
  },
});
