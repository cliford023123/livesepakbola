/**
 * Tipe data inti aplikasi BolaLive Legal.
 * Semua provider (mock, API-Football, dsb.) harus memetakan responsnya
 * ke bentuk-bentuk di file ini sehingga UI tidak bergantung pada satu API.
 */

export type MatchStatus =
  | 'scheduled'
  | 'live'
  | 'half_time'
  | 'full_time'
  | 'postponed'
  | 'canceled';

export type PlayerPosition = 'GK' | 'DF' | 'MF' | 'FW';

export type FormResult = 'W' | 'D' | 'L';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  country: string;
  logoUrl?: string;
  /** Warna identitas klub, dipakai untuk badge inisial. */
  primaryColor?: string;
  stadium?: string;
  coach?: string;
  foundedYear?: number;
}

export interface League {
  id: string;
  name: string;
  country: string;
  season: string;
  logoUrl?: string;
  isPopular: boolean;
}

export interface Score {
  home: number;
  away: number;
}

export interface Match {
  id: string;
  leagueId: string;
  leagueName: string;
  round: string;
  /** Waktu kick-off dalam ISO 8601. */
  kickoffIso: string;
  status: MatchStatus;
  /** Menit berjalan, hanya relevan saat status live. */
  minute?: number;
  venue?: string;
  referee?: string;
  homeTeam: Team;
  awayTeam: Team;
  score?: Score;
  /** True bila ada tautan nonton legal terkurasi untuk pertandingan ini. */
  hasLegalStream: boolean;
}

export interface StatLine {
  key: string;
  label: string;
  home: number;
  away: number;
  unit?: '%' | 'count' | 'xg';
}

export interface MatchStatistic {
  matchId: string;
  stats: StatLine[];
}

export type MatchEventType =
  | 'goal'
  | 'own_goal'
  | 'penalty_goal'
  | 'penalty_missed'
  | 'yellow_card'
  | 'red_card'
  | 'substitution'
  | 'var';

export interface MatchEvent {
  id: string;
  matchId: string;
  minute: number;
  extraMinute?: number;
  type: MatchEventType;
  teamId: string;
  playerName: string;
  assistName?: string;
  playerInName?: string;
  playerOutName?: string;
  detail?: string;
}

export interface LineupPlayer {
  shirtNumber: number;
  name: string;
  position: PlayerPosition;
}

export interface Lineup {
  matchId: string;
  teamId: string;
  formation: string;
  coach: string;
  startingXI: LineupPlayer[];
  substitutes: LineupPlayer[];
}

export interface MatchDetail extends Match {
  statistics?: MatchStatistic;
  events: MatchEvent[];
  lineups: Lineup[];
  headToHead: Match[];
  homeForm: FormResult[];
  awayForm: FormResult[];
}

export interface Standing {
  leagueId: string;
  position: number;
  team: Team;
  played: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form?: FormResult[];
}

/** Tipe akses sumber siaran legal. */
export type LegalAccessType = 'free' | 'free_to_air' | 'subscription' | 'login_required';

/**
 * Sumber nonton legal/resmi. HANYA sumber yang lolos
 * validateLegalSource() yang boleh tampil di UI.
 */
export interface LegalStreamSource {
  id: string;
  matchId: string;
  platformName: string;
  officialUrl: string;
  accessType: LegalAccessType;
  region: string;
  rightsNote: string;
  isOfficial: boolean;
  /** ISO 8601 — kapan terakhir tautan diverifikasi admin. */
  lastVerifiedAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  sourceName: string;
  officialUrl: string;
  publishedAtIso: string;
  imageUrl?: string;
  isOfficial: boolean;
}

export interface TopScorer {
  playerName: string;
  teamId: string;
  teamName: string;
  goals: number;
  assists: number;
}

export interface SquadPlayer {
  name: string;
  position: PlayerPosition;
  shirtNumber?: number;
  nationality?: string;
}

export interface TeamSeasonStats {
  played: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface TeamDetailData {
  team: Team;
  squad: SquadPlayer[];
  nextMatches: Match[];
  recentMatches: Match[];
  seasonStats?: TeamSeasonStats;
}

export interface LeagueDetailData {
  league: League;
  fixtures: Match[];
  results: Match[];
  standings: Standing[];
  topScorers: TopScorer[];
  teams: Team[];
}

export interface PlayerSearchResult {
  name: string;
  position: PlayerPosition;
  teamId: string;
  teamName: string;
}

export interface SearchResults {
  teams: Team[];
  leagues: League[];
  matches: Match[];
  players: PlayerSearchResult[];
}
