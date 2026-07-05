import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import type { Standing } from '../types/football';
import { TeamBadge } from './TeamBadge';

interface Props {
  standings: Standing[];
  onTeamPress?: (teamId: string) => void;
}

const COL = { pos: 22, num: 26, wide: 30 } as const;

/** Tabel klasemen: Pos, Tim, M(ain), M(enang), S(eri), K(alah), GM, GK, SG, Poin. */
export function StandingTable({ standings, onTeamPress }: Props): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.headerCell, { width: COL.pos }]}>#</Text>
        <Text style={[styles.headerCell, styles.teamCellHeader]}>Tim</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>M</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>M</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>S</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>K</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>GM</Text>
        <Text style={[styles.headerCell, { width: COL.num }]}>GK</Text>
        <Text style={[styles.headerCell, { width: COL.wide }]}>SG</Text>
        <Text style={[styles.headerCell, styles.pointsHeader, { width: COL.wide }]}>Poin</Text>
      </View>

      {standings.map((row) => (
        <Pressable
          key={row.team.id}
          onPress={onTeamPress !== undefined ? () => onTeamPress(row.team.id) : undefined}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <Text style={[styles.cell, styles.posCell, { width: COL.pos }]}>{row.position}</Text>
          <View style={styles.teamCell}>
            <TeamBadge team={row.team} size={20} />
            <Text style={styles.teamName} numberOfLines={1}>
              {row.team.shortName}
            </Text>
          </View>
          <Text style={[styles.cell, { width: COL.num }]}>{row.played}</Text>
          <Text style={[styles.cell, { width: COL.num }]}>{row.won}</Text>
          <Text style={[styles.cell, { width: COL.num }]}>{row.draw}</Text>
          <Text style={[styles.cell, { width: COL.num }]}>{row.lost}</Text>
          <Text style={[styles.cell, { width: COL.num }]}>{row.goalsFor}</Text>
          <Text style={[styles.cell, { width: COL.num }]}>{row.goalsAgainst}</Text>
          <Text style={[styles.cell, { width: COL.wide }]}>
            {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
          </Text>
          <Text style={[styles.cell, styles.pointsCell, { width: COL.wide }]}>{row.points}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
    marginHorizontal: spacing(4),
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(2),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(2.25),
    paddingHorizontal: spacing(1),
  },
  headerRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing(2),
    marginBottom: spacing(1),
  },
  pressed: {
    opacity: 0.7,
  },
  headerCell: {
    color: colors.textFaint,
    fontSize: font.xs,
    fontWeight: '700',
    textAlign: 'center',
  },
  teamCellHeader: {
    flex: 1,
    textAlign: 'left',
    paddingLeft: spacing(1),
  },
  pointsHeader: {
    color: colors.primary,
  },
  cell: {
    color: colors.textMuted,
    fontSize: font.xs,
    textAlign: 'center',
  },
  posCell: {
    color: colors.text,
    fontWeight: '700',
  },
  teamCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.5),
    paddingLeft: spacing(1),
  },
  teamName: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
    flexShrink: 1,
  },
  pointsCell: {
    color: colors.primary,
    fontWeight: '800',
  },
});
