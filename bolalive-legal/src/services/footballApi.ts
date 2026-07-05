import type {
  League,
  LeagueDetailData,
  Match,
  MatchDetail,
  NewsItem,
  SearchResults,
  Standing,
  TeamDetailData,
} from '../types/football';
import { getFootballProvider } from './providers';

/**
 * Facade API bola untuk seluruh UI.
 * Layar TIDAK boleh memanggil provider secara langsung —
 * selalu lewat fungsi-fungsi di file ini agar provider mudah diganti.
 */

export const getProviderName = (): string => getFootballProvider().name;

export const getLeagues = (): Promise<League[]> => getFootballProvider().getLeagues();

export const getTodayMatches = (): Promise<Match[]> => getFootballProvider().getTodayMatches();

export const getMatchesByDate = (date: string): Promise<Match[]> =>
  getFootballProvider().getMatchesByDate(date);

export const getLiveMatches = (): Promise<Match[]> => getFootballProvider().getLiveMatches();

export const getMatchDetail = (matchId: string): Promise<MatchDetail> =>
  getFootballProvider().getMatchDetail(matchId);

export const getLeagueStandings = (leagueId: string, season: string): Promise<Standing[]> =>
  getFootballProvider().getLeagueStandings(leagueId, season);

export const getLeagueDetail = (leagueId: string): Promise<LeagueDetailData> =>
  getFootballProvider().getLeagueDetail(leagueId);

export const getTeamDetail = (teamId: string): Promise<TeamDetailData> =>
  getFootballProvider().getTeamDetail(teamId);

export const searchFootball = (query: string): Promise<SearchResults> =>
  getFootballProvider().searchFootball(query);

export const getNews = (): Promise<NewsItem[]> => getFootballProvider().getNews();
