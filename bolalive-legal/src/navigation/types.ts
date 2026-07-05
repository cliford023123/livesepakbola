import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

/** Param list stack utama. */
export type RootStackParamList = {
  MainTabs: undefined;
  MatchDetail: { matchId: string };
  TeamDetail: { teamId: string };
  LeagueDetail: { leagueId: string };
  Search: undefined;
  Settings: undefined;
};

/** Param list bottom tabs. */
export type MainTabParamList = {
  Home: undefined;
  Matches: undefined;
  Watch: undefined;
  Leagues: undefined;
  Favorites: undefined;
};

export type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
