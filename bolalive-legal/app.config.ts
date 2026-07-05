import type { ExpoConfig } from 'expo/config';

/**
 * Konfigurasi dinamis Expo.
 * Expo CLI otomatis memuat file `.env` sehingga variabel di bawah
 * tersedia lewat process.env saat build/start.
 * Nilai diteruskan ke aplikasi melalui `extra` (dibaca via expo-constants).
 */
const config: ExpoConfig = {
  name: 'BolaLive Legal',
  slug: 'bolalive-legal',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  backgroundColor: '#0B0F14',
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#0B0F14',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  extra: {
    FOOTBALL_API_BASE_URL: process.env.FOOTBALL_API_BASE_URL ?? '',
    FOOTBALL_API_KEY: process.env.FOOTBALL_API_KEY ?? '',
    LEGAL_STREAM_SOURCE_MODE: process.env.LEGAL_STREAM_SOURCE_MODE ?? 'manual',
  },
};

export default config;
