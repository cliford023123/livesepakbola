import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cardStyle, colors, font, spacing } from '../constants/theme';
import type { Lineup, LineupPlayer, Team } from '../types/football';
import { TeamBadge } from './TeamBadge';

interface Props {
  lineups: Lineup[];
  homeTeam: Team;
  awayTeam: Team;
}

function PlayerRow({ player }: { player: LineupPlayer }): React.JSX.Element {
  return (
    <View style={styles.playerRow}>
      <Text style={styles.shirtNumber}>{player.shirtNumber}</Text>
      <Text style={styles.playerName} numberOfLines={1}>
        {player.name}
      </Text>
      <Text style={styles.position}>{player.position}</Text>
    </View>
  );
}

function TeamLineup({ lineup, team }: { lineup: Lineup; team: Team }): React.JSX.Element {
  return (
    <View style={styles.teamCard}>
      <View style={styles.teamHeader}>
        <TeamBadge team={team} size={26} />
        <View style={styles.teamHeaderText}>
          <Text style={styles.teamName} numberOfLines={1}>
            {team.name}
          </Text>
          <Text style={styles.formation}>
            {lineup.formation} · Pelatih: {lineup.coach}
          </Text>
        </View>
      </View>

      <Text style={styles.groupLabel}>Starting XI</Text>
      {lineup.startingXI.map((player) => (
        <PlayerRow key={`${lineup.teamId}-${player.shirtNumber}`} player={player} />
      ))}

      <Text style={styles.groupLabel}>Cadangan</Text>
      {lineup.substitutes.map((player) => (
        <PlayerRow key={`${lineup.teamId}-sub-${player.shirtNumber}`} player={player} />
      ))}
    </View>
  );
}

/** Line-up kedua tim (vertikal, mudah dibaca di layar sempit). */
export function LineupView({ lineups, homeTeam, awayTeam }: Props): React.JSX.Element {
  const homeLineup = lineups.find((l) => l.teamId === homeTeam.id);
  const awayLineup = lineups.find((l) => l.teamId === awayTeam.id);

  return (
    <View style={styles.container}>
      {homeLineup !== undefined && <TeamLineup lineup={homeLineup} team={homeTeam} />}
      {awayLineup !== undefined && <TeamLineup lineup={awayLineup} team={awayTeam} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing(3),
  },
  teamCard: {
    ...cardStyle,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
    marginBottom: spacing(3),
  },
  teamHeaderText: {
    flex: 1,
  },
  teamName: {
    color: colors.text,
    fontSize: font.md,
    fontWeight: '800',
  },
  formation: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: 2,
  },
  groupLabel: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: spacing(3),
    marginBottom: spacing(2),
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    gap: spacing(3),
  },
  shirtNumber: {
    color: colors.textFaint,
    fontSize: font.sm,
    fontWeight: '700',
    width: 24,
    textAlign: 'center',
  },
  playerName: {
    flex: 1,
    color: colors.text,
    fontSize: font.sm,
  },
  position: {
    color: colors.textMuted,
    fontSize: font.xs,
    fontWeight: '700',
  },
});
