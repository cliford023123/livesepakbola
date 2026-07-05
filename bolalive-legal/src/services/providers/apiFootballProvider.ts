import type { AxiosInstance } from 'axios';
import { appConfig } from '../../constants/config';
import type {
  League,
  LeagueDetailData,
  Match,
  MatchDetail,
  MatchStatus,
  NewsItem,
  SearchResults,
  Standing,
  Team,
  TeamDetailData,
} from '../../types/football';
import { toDateKey } from '../../utils/date';
import { ApiError, createApiClient } from '../apiClient';
import type { FootballDataProvider } from './provider';

/**
 * Adapter untuk API-Football (v3.football.api-sports.io).
 * Aktif otomatis setelah FOOTBALL_API_BASE_URL dan FOOTBALL_API_KEY diisi di .env.
 *
 * Catatan pemetaan respons API-Football -> tipe internal ada di fungsi map* di bawah.
 * Untuk provider lain (Sportmonks, football-data.org), buat file adapter serupa
 * yang mengimplementasikan FootballDataProvider.
 */

// --- Bentuk respons minimum API-Football yang kita baca ---
interface AFTeam {
  id: number;
  name: string;
  logo?: string;
}

interface AFFixture {
  fixture: {
    id: number;
    date: string;
    status: { short: string; elapsed: number | null };
    venue?: { name?: string | null };
    referee?: string | null;
  };
  league: { id: number; name: string; round?: string };
  teams: { home: AFTeam; away: AFTeam };
  goals: { home: number | null; away: number | null };
}

interface AFStandingRow {
  rank: number;
  team: AFTeam;
  points: number;
  goalsDiff: number;
  all: {
    played: number;
    win: number;
    draw: number;
    lose: number;
    goals: { for: number; against: number };
  };
}

const mapStatus = (short: string): MatchStatus => {
  switch (short) {
    case '1H':
    case '2H':
    case 'ET':
    case 'BT':
    case 'P':
    case 'LIVE':
      return 'live';
    case 'HT':
      return 'half_time';
    case 'FT':
    case 'AET':
    case 'PEN':
      return 'full_time';
    case 'PST':
      return 'postponed';
    case 'CANC':
    case 'ABD':
      return 'canceled';
    default:
      return 'scheduled';
  }
};

const mapTeam = (team: AFTeam): Team => ({
  id: String(team.id),
  name: team.name,
  shortName: team.name.slice(0, 3).toUpperCase(),
  country: '',
  ...(team.logo !== undefined ? { logoUrl: team.logo } : {}),
});

const mapFixture = (fx: AFFixture): Match => {
  const status = mapStatus(fx.fixture.status.short);
  const hasScore = fx.goals.home !== null && fx.goals.away !== null;
  return {
    id: String(fx.fixture.id),
    leagueId: String(fx.league.id),
    leagueName: fx.league.name,
    round: fx.league.round ?? '',
    kickoffIso: fx.fixture.date,
    status,
    ...(fx.fixture.status.elapsed !== null ? { minute: fx.fixture.status.elapsed } : {}),
    ...(fx.fixture.venue?.name ? { venue: fx.fixture.venue.name } : {}),
    ...(fx.fixture.referee ? { referee: fx.fixture.referee } : {}),
    homeTeam: mapTeam(fx.teams.home),
    awayTeam: mapTeam(fx.teams.away),
    ...(hasScore ? { score: { home: fx.goals.home ?? 0, away: fx.goals.away ?? 0 } } : {}),
    // Tautan legal selalu dikurasi terpisah (legalStreamService), bukan dari API skor.
    hasLegalStream: false,
  };
};

const mapStandingRow = (leagueId: string, row: AFStandingRow): Standing => ({
  leagueId,
  position: row.rank,
  team: mapTeam(row.team),
  played: row.all.played,
  won: row.all.win,
  draw: row.all.draw,
  lost: row.all.lose,
  goalsFor: row.all.goals.for,
  goalsAgainst: row.all.goals.against,
  goalDifference: row.goalsDiff,
  points: row.points,
});

let clientInstance: AxiosInstance | null = null;

const client = (): AxiosInstance => {
  if (!clientInstance) {
    clientInstance = createApiClient(appConfig.footballApiBaseUrl, appConfig.footballApiKey);
  }
  return clientInstance;
};

const fetchFixtures = async (params: Record<string, string>): Promise<Match[]> => {
  const { data } = await client().get<{ response: AFFixture[] }>('/fixtures', { params });
  return data.response.map(mapFixture);
};

export const apiFootballProvider: FootballDataProvider = {
  name: 'API-Football',

  async getLeagues(): Promise<League[]> {
    const { data } = await client().get<{
      response: Array<{ league: { id: number; name: string; logo?: string }; country: { name: string } }>;
    }>('/leagues', { params: { current: 'true' } });
    return data.response.map((item) => ({
      id: String(item.league.id),
      name: item.league.name,
      country: item.country.name,
      season: '',
      ...(item.league.logo !== undefined ? { logoUrl: item.league.logo } : {}),
      isPopular: false,
    }));
  },

  getTodayMatches(): Promise<Match[]> {
    return fetchFixtures({ date: toDateKey(new Date()) });
  },

  getMatchesByDate(dateKey: string): Promise<Match[]> {
    return fetchFixtures({ date: dateKey });
  },

  getLiveMatches(): Promise<Match[]> {
    return fetchFixtures({ live: 'all' });
  },

  async getMatchDetail(matchId: string): Promise<MatchDetail> {
    const matches = await fetchFixtures({ id: matchId });
    const match = matches[0];
    if (!match) {
      throw new ApiError('Pertandingan tidak ditemukan.');
    }
    // TODO: lengkapi dengan endpoint /fixtures/statistics, /fixtures/events,
    // /fixtures/lineups, dan /fixtures/headtohead lalu petakan ke tipe internal.
    return {
      ...match,
      events: [],
      lineups: [],
      headToHead: [],
      homeForm: [],
      awayForm: [],
    };
  },

  async getLeagueStandings(leagueId: string, season: string): Promise<Standing[]> {
    const { data } = await client().get<{
      response: Array<{ league: { standings: AFStandingRow[][] } }>;
    }>('/standings', { params: { league: leagueId, season } });
    const rows = data.response[0]?.league.standings[0] ?? [];
    return rows.map((row) => mapStandingRow(leagueId, row));
  },

  async getLeagueDetail(_leagueId: string): Promise<LeagueDetailData> {
    // TODO: komposisikan dari /fixtures?league=, /standings, /players/topscorers, /teams.
    throw new ApiError('getLeagueDetail belum diimplementasikan untuk API-Football.');
  },

  async getTeamDetail(_teamId: string): Promise<TeamDetailData> {
    // TODO: komposisikan dari /teams?id=, /players/squads, /fixtures?team=.
    throw new ApiError('getTeamDetail belum diimplementasikan untuk API-Football.');
  },

  async searchFootball(_query: string): Promise<SearchResults> {
    // TODO: gabungkan /teams?search= dan /leagues?search=.
    throw new ApiError('searchFootball belum diimplementasikan untuk API-Football.');
  },

  async getNews(): Promise<NewsItem[]> {
    // API-Football tidak menyediakan berita; gunakan adapter berita
    // berlisensi/RSS resmi terpisah (lihat newsService).
    return [];
  },
};
