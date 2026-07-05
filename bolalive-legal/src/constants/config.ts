import Constants from 'expo-constants';

export type LegalStreamSourceMode = 'manual' | 'api';

export interface AppConfig {
  footballApiBaseUrl: string;
  footballApiKey: string;
  legalStreamSourceMode: LegalStreamSourceMode;
}

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;

const readString = (key: string): string => {
  const value = extra[key];
  return typeof value === 'string' ? value.trim() : '';
};

/** Konfigurasi runtime dari .env (via app.config.ts -> extra). */
export const appConfig: AppConfig = {
  footballApiBaseUrl: readString('FOOTBALL_API_BASE_URL'),
  footballApiKey: readString('FOOTBALL_API_KEY'),
  legalStreamSourceMode: readString('LEGAL_STREAM_SOURCE_MODE') === 'api' ? 'api' : 'manual',
};

/**
 * Mode mock aktif bila API key/base URL belum diisi,
 * sehingga aplikasi tetap bisa dijalankan tanpa kredensial.
 */
export const isMockMode: boolean =
  appConfig.footballApiBaseUrl.length === 0 || appConfig.footballApiKey.length === 0;
