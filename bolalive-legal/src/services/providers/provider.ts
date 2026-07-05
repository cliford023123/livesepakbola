import type {
  League,
  LeagueDetailData,
  Match,
  MatchDetail,
  NewsItem,
  SearchResults,
  Standing,
  TeamDetailData,
} from '../../types/football';

/**
 * Kontrak yang harus dipenuhi setiap provider data bola
 * (mock, API-Football, Sportmonks, football-data.org, dst.).
 * UI hanya bergantung pada interface ini — mengganti provider
 * tidak memerlukan perubahan di layar mana pun.
 */
export interface FootballDataProvider {
  readonly name: string;
  getLeagues(): Promise<League[]>;
  getTodayMatches(): Promise<Match[]>;
  /** @param dateKey format YYYY-MM-DD (waktu lokal perangkat). */
  getMatchesByDate(dateKey: string): Promise<Match[]>;
  getLiveMatches(): Promise<Match[]>;
  getMatchDetail(matchId: string): Promise<MatchDetail>;
  getLeagueStandings(leagueId: string, season: string): Promise<Standing[]>;
  getLeagueDetail(leagueId: string): Promise<LeagueDetailData>;
  getTeamDetail(teamId: string): Promise<TeamDetailData>;
  searchFootball(query: string): Promise<SearchResults>;
  getNews(): Promise<NewsItem[]>;
}
