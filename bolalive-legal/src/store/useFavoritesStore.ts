import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { League, Team } from '../types/football';

/** Snapshot ringan pertandingan favorit (data segar diambil ulang saat dibuka). */
export interface FavoriteMatch {
  id: string;
  label: string;
  leagueName: string;
  kickoffIso: string;
}

export interface FavoriteTeam {
  id: string;
  name: string;
  shortName: string;
  country: string;
  primaryColor?: string;
}

export interface FavoriteLeague {
  id: string;
  name: string;
  country: string;
}

interface FavoritesState {
  teams: FavoriteTeam[];
  leagues: FavoriteLeague[];
  matches: FavoriteMatch[];
  toggleTeam: (team: Team) => void;
  toggleLeague: (league: League) => void;
  toggleMatch: (match: FavoriteMatch) => void;
  isTeamFavorite: (teamId: string) => boolean;
  isLeagueFavorite: (leagueId: string) => boolean;
  isMatchFavorite: (matchId: string) => boolean;
  clearAll: () => void;
}

/** Favorit disimpan lokal via AsyncStorage (zustand persist). */
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      teams: [],
      leagues: [],
      matches: [],

      toggleTeam: (team) =>
        set((state) => ({
          teams: state.teams.some((t) => t.id === team.id)
            ? state.teams.filter((t) => t.id !== team.id)
            : [
                ...state.teams,
                {
                  id: team.id,
                  name: team.name,
                  shortName: team.shortName,
                  country: team.country,
                  ...(team.primaryColor !== undefined ? { primaryColor: team.primaryColor } : {}),
                },
              ],
        })),

      toggleLeague: (league) =>
        set((state) => ({
          leagues: state.leagues.some((l) => l.id === league.id)
            ? state.leagues.filter((l) => l.id !== league.id)
            : [...state.leagues, { id: league.id, name: league.name, country: league.country }],
        })),

      toggleMatch: (match) =>
        set((state) => ({
          matches: state.matches.some((m) => m.id === match.id)
            ? state.matches.filter((m) => m.id !== match.id)
            : [...state.matches, match],
        })),

      isTeamFavorite: (teamId) => get().teams.some((t) => t.id === teamId),
      isLeagueFavorite: (leagueId) => get().leagues.some((l) => l.id === leagueId),
      isMatchFavorite: (matchId) => get().matches.some((m) => m.id === matchId),

      clearAll: () => set({ teams: [], leagues: [], matches: [] }),
    }),
    {
      name: 'bolalive-favorites',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
