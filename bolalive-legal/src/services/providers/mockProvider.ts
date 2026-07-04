import type {
  League,
  LeagueDetailData,
  Match,
  MatchDetail,
  NewsItem,
  PlayerSearchResult,
  SearchResults,
  Standing,
  Team,
  TeamDetailData,
  TeamSeasonStats,
} from '../../types/football';
import { toDateKey } from '../../utils/date';
import {
  MOCK_EVENTS,
  MOCK_FORMS,
  MOCK_LEAGUES,
  MOCK_LEAGUE_TEAM_IDS,
  MOCK_LINEUPS,
  MOCK_MATCHES,
  MOCK_NEWS,
  MOCK_SQUADS,
  MOCK_STANDINGS,
  MOCK_STATISTICS,
  MOCK_TEAMS,
  MOCK_TOP_SCORERS,
} from '../mockData';
import type { FootballDataProvider } from './provider';

/** Simulasi latensi jaringan agar loading state terlihat nyata. */
const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const LATENCY_MS = 350;

const byKickoffAsc = (a: Match, b: Match): number =>
  new Date(a.kickoffIso).getTime() - new Date(b.kickoffIso).getTime();

const byKickoffDesc = (a: Match, b: Match): number =>
  new Date(b.kickoffIso).getTime() - new Date(a.kickoffIso).getTime();

const teamInMatch = (match: Match, teamId: string): boolean =>
  match.homeTeam.id === teamId || match.awayTeam.id === teamId;

const buildMatchDetail = (match: Match): MatchDetail => {
  const statistics = MOCK_STATISTICS[match.id];
  // Head-to-head: pertandingan selesai lain yang mempertemukan kedua tim.
  const headToHead = MOCK_MATCHES.filter(
    (m) =>
      m.id !== match.id &&
      m.status === 'full_time' &&
      teamInMatch(m, match.homeTeam.id) &&
      teamInMatch(m, match.awayTeam.id),
  ).sort(byKickoffDesc);

  return {
    ...match,
    ...(statistics !== undefined ? { statistics } : {}),
    events: MOCK_EVENTS[match.id] ?? [],
    lineups: MOCK_LINEUPS[match.id] ?? [],
    headToHead,
    homeForm: MOCK_FORMS[match.homeTeam.id] ?? [],
    awayForm: MOCK_FORMS[match.awayTeam.id] ?? [],
  };
};

const seasonStatsFromStandings = (teamId: string): TeamSeasonStats | undefined => {
  for (const rows of Object.values(MOCK_STANDINGS)) {
    const row = rows.find((r) => r.team.id === teamId);
    if (row) {
      return {
        played: row.played,
        won: row.won,
        draw: row.draw,
        lost: row.lost,
        goalsFor: row.goalsFor,
        goalsAgainst: row.goalsAgainst,
      };
    }
  }
  return undefined;
};

/** Provider berbasis mock data — aktif selama API key belum dikonfigurasi. */
export const mockProvider: FootballDataProvider = {
  name: 'Mock Data (offline)',

  async getLeagues(): Promise<League[]> {
    await delay(LATENCY_MS);
    return [...MOCK_LEAGUES];
  },

  async getTodayMatches(): Promise<Match[]> {
    await delay(LATENCY_MS);
    const todayKey = toDateKey(new Date());
    return MOCK_MATCHES.filter((m) => toDateKey(new Date(m.kickoffIso)) === todayKey).sort(
      byKickoffAsc,
    );
  },

  async getMatchesByDate(dateKey: string): Promise<Match[]> {
    await delay(LATENCY_MS);
    return MOCK_MATCHES.filter((m) => toDateKey(new Date(m.kickoffIso)) === dateKey).sort(
      byKickoffAsc,
    );
  },

  async getLiveMatches(): Promise<Match[]> {
    await delay(LATENCY_MS);
    return MOCK_MATCHES.filter((m) => m.status === 'live' || m.status === 'half_time').sort(
      byKickoffAsc,
    );
  },

  async getMatchDetail(matchId: string): Promise<MatchDetail> {
    await delay(LATENCY_MS);
    const match = MOCK_MATCHES.find((m) => m.id === matchId);
    if (!match) {
      throw new Error('Pertandingan tidak ditemukan.');
    }
    return buildMatchDetail(match);
  },

  async getLeagueStandings(leagueId: string, _season: string): Promise<Standing[]> {
    await delay(LATENCY_MS);
    return MOCK_STANDINGS[leagueId] ?? [];
  },

  async getLeagueDetail(leagueId: string): Promise<LeagueDetailData> {
    await delay(LATENCY_MS);
    const league = MOCK_LEAGUES.find((l) => l.id === leagueId);
    if (!league) {
      throw new Error('Liga tidak ditemukan.');
    }
    const leagueMatches = MOCK_MATCHES.filter((m) => m.leagueId === leagueId);
    const teamIds = MOCK_LEAGUE_TEAM_IDS[leagueId] ?? [];
    return {
      league,
      fixtures: leagueMatches.filter((m) => m.status === 'scheduled').sort(byKickoffAsc),
      results: leagueMatches.filter((m) => m.status === 'full_time').sort(byKickoffDesc),
      standings: MOCK_STANDINGS[leagueId] ?? [],
      topScorers: MOCK_TOP_SCORERS[leagueId] ?? [],
      teams: teamIds.map((id) => MOCK_TEAMS[id]).filter((team): team is Team => team !== undefined),
    };
  },

  async getTeamDetail(teamId: string): Promise<TeamDetailData> {
    await delay(LATENCY_MS);
    const team = MOCK_TEAMS[teamId];
    if (!team) {
      throw new Error('Tim tidak ditemukan.');
    }
    const teamMatches = MOCK_MATCHES.filter((m) => teamInMatch(m, teamId));
    const seasonStats = seasonStatsFromStandings(teamId);
    return {
      team,
      squad: MOCK_SQUADS[teamId] ?? [],
      nextMatches: teamMatches
        .filter((m) => m.status === 'scheduled' || m.status === 'live' || m.status === 'half_time')
        .sort(byKickoffAsc)
        .slice(0, 5),
      recentMatches: teamMatches
        .filter((m) => m.status === 'full_time')
        .sort(byKickoffDesc)
        .slice(0, 5),
      ...(seasonStats !== undefined ? { seasonStats } : {}),
    };
  },

  async searchFootball(query: string): Promise<SearchResults> {
    await delay(LATENCY_MS);
    const q = query.trim().toLowerCase();
    if (q.length === 0) {
      return { teams: [], leagues: [], matches: [], players: [] };
    }

    const teams = Object.values(MOCK_TEAMS).filter(
      (team) =>
        team.name.toLowerCase().includes(q) || team.shortName.toLowerCase().includes(q),
    );

    const leagues = MOCK_LEAGUES.filter(
      (league) =>
        league.name.toLowerCase().includes(q) || league.country.toLowerCase().includes(q),
    );

    const matches = MOCK_MATCHES.filter(
      (m) =>
        m.homeTeam.name.toLowerCase().includes(q) ||
        m.awayTeam.name.toLowerCase().includes(q) ||
        m.leagueName.toLowerCase().includes(q),
    ).sort(byKickoffAsc);

    const players: PlayerSearchResult[] = [];
    for (const [teamId, squad] of Object.entries(MOCK_SQUADS)) {
      const team = MOCK_TEAMS[teamId];
      if (!team) continue;
      for (const player of squad) {
        if (player.name.toLowerCase().includes(q)) {
          players.push({
            name: player.name,
            position: player.position,
            teamId,
            teamName: team.name,
          });
        }
      }
    }

    return { teams, leagues, matches, players };
  },

  async getNews(): Promise<NewsItem[]> {
    await delay(LATENCY_MS);
    // Hanya berita dari sumber resmi yang dikembalikan.
    return MOCK_NEWS.filter((item) => item.isOfficial);
  },
};
