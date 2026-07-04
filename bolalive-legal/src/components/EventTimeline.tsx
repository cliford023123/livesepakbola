import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, spacing } from '../constants/theme';
import type { MatchEvent, MatchEventType } from '../types/football';

interface Props {
  events: MatchEvent[];
  homeTeamId: string;
}

const eventIcon = (type: MatchEventType): string => {
  switch (type) {
    case 'goal':
      return '⚽';
    case 'own_goal':
      return '⚽ (GBD)';
    case 'penalty_goal':
      return '⚽ (P)';
    case 'penalty_missed':
      return '✖ (P)';
    case 'yellow_card':
      return '🟨';
    case 'red_card':
      return '🟥';
    case 'substitution':
      return '🔁';
    case 'var':
      return '🖥 VAR';
  }
};

const eventText = (event: MatchEvent): string => {
  if (event.type === 'substitution' && event.playerInName !== undefined) {
    return `Masuk: ${event.playerInName} · Keluar: ${event.playerOutName ?? '-'}`;
  }
  if (event.assistName !== undefined) {
    return `${event.playerName} (assist: ${event.assistName})`;
  }
  return event.playerName;
};

/** Timeline event: event tim home rata kiri, tim away rata kanan. */
export function EventTimeline({ events, homeTeamId }: Props): React.JSX.Element {
  const sorted = [...events].sort(
    (a, b) => a.minute + (a.extraMinute ?? 0) / 10 - (b.minute + (b.extraMinute ?? 0) / 10),
  );

  return (
    <View style={styles.container}>
      {sorted.map((event) => {
        const isHome = event.teamId === homeTeamId;
        const minuteLabel =
          event.extraMinute !== undefined
            ? `${event.minute}+${event.extraMinute}'`
            : `${event.minute}'`;
        return (
          <View key={event.id} style={[styles.row, !isHome && styles.rowAway]}>
            <View style={[styles.bubble, !isHome && styles.bubbleAway]}>
              <View style={styles.bubbleHeader}>
                <Text style={styles.minute}>{minuteLabel}</Text>
                <Text style={styles.icon}>{eventIcon(event.type)}</Text>
              </View>
              <Text style={styles.player}>{eventText(event)}</Text>
              {event.detail !== undefined && <Text style={styles.detail}>{event.detail}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing(2.5),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  rowAway: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '82%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(3),
  },
  bubbleAway: {
    backgroundColor: colors.surfaceAlt,
  },
  bubbleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(2),
    marginBottom: spacing(1),
  },
  minute: {
    color: colors.primary,
    fontSize: font.xs,
    fontWeight: '800',
  },
  icon: {
    fontSize: font.xs,
    color: colors.text,
  },
  player: {
    color: colors.text,
    fontSize: font.sm,
    fontWeight: '600',
  },
  detail: {
    color: colors.textMuted,
    fontSize: font.xs,
    marginTop: spacing(1),
  },
});
