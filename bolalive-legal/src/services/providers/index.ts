import { isMockMode } from '../../constants/config';
import { apiFootballProvider } from './apiFootballProvider';
import { mockProvider } from './mockProvider';
import type { FootballDataProvider } from './provider';

/**
 * Pemilihan provider aktif:
 * - Tanpa API key di .env -> mock data (aplikasi tetap jalan penuh).
 * - Dengan API key       -> adapter API sungguhan.
 */
export const getFootballProvider = (): FootballDataProvider =>
  isMockMode ? mockProvider : apiFootballProvider;

export type { FootballDataProvider } from './provider';
