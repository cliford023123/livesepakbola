import { appConfig } from '../constants/config';
import type { LegalStreamSource } from '../types/football';
import { MOCK_LEGAL_SOURCES } from './mockData';

/**
 * Layanan sumber nonton LEGAL.
 *
 * Prinsip keras (lihat README):
 * - Hanya sumber resmi/berlisensi yang boleh sampai ke UI.
 * - Tidak ada pencarian/scraping situs streaming ilegal, mirror, atau tidak resmi.
 * - Sumber yang gagal validasi dibuang secara diam-diam, bukan ditampilkan.
 */

/** Placeholder domain terlarang — perluas daftar ini saat kurasi produksi. */
export const BLACKLISTED_DOMAINS: readonly string[] = [
  'illegal-stream.example',
  'mirror-stream.example',
  'pirate-football.example',
];

const VALID_ACCESS_TYPES: readonly string[] = [
  'free',
  'free_to_air',
  'subscription',
  'login_required',
];

export interface LegalSourceValidation {
  valid: boolean;
  /** Alasan kegagalan (untuk logging/debug admin, bukan untuk UI publik). */
  reasons: string[];
}

/** Ekstrak hostname tanpa mengandalkan URL global (Hermes-safe). */
const extractHostname = (url: string): string | null => {
  const matchResult = /^https?:\/\/([^/:?#]+)/i.exec(url.trim());
  return matchResult ? matchResult[1].toLowerCase() : null;
};

const isBlacklistedHost = (hostname: string): boolean =>
  BLACKLISTED_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );

/**
 * Validasi satu sumber siaran. Sumber HANYA boleh tampil di UI bila valid=true.
 */
export function validateLegalSource(source: LegalStreamSource): LegalSourceValidation {
  const reasons: string[] = [];

  if (source.isOfficial !== true) {
    reasons.push('Sumber tidak ditandai resmi (isOfficial harus true).');
  }

  const hostname = extractHostname(source.officialUrl);
  if (!hostname) {
    reasons.push('officialUrl bukan URL http(s) yang valid.');
  } else if (isBlacklistedHost(hostname)) {
    reasons.push(`Domain "${hostname}" masuk blacklist.`);
  }

  if (!VALID_ACCESS_TYPES.includes(source.accessType)) {
    reasons.push('accessType tidak dikenal.');
  }

  if (source.rightsNote.trim().length === 0) {
    reasons.push('rightsNote (catatan hak siar) wajib diisi.');
  }

  if (source.region.trim().length === 0) {
    reasons.push('region wajib diisi.');
  }

  if (Number.isNaN(new Date(source.lastVerifiedAt).getTime())) {
    reasons.push('lastVerifiedAt bukan tanggal yang valid.');
  }

  return { valid: reasons.length === 0, reasons };
}

/** Saring daftar sumber — hanya yang lolos validasi yang dikembalikan. */
export function filterOfficialSources(sources: LegalStreamSource[]): LegalStreamSource[] {
  return sources.filter((source) => validateLegalSource(source).valid);
}

/**
 * Ambil sumber nonton legal untuk satu pertandingan.
 * Mode "manual" (default): daftar terkurasi admin (saat ini mock data).
 * Mode "api": siap disambungkan ke backend kurasi sendiri di masa depan.
 * Hasil SELALU melewati filterOfficialSources.
 */
export async function getLegalStreamsByMatch(matchId: string): Promise<LegalStreamSource[]> {
  // Kedua mode saat ini membaca daftar terkurasi lokal; mode "api" tinggal
  // diarahkan ke endpoint backend kurasi Anda tanpa mengubah pemanggilnya.
  const curated = MOCK_LEGAL_SOURCES.filter((source) => source.matchId === matchId);
  const official = filterOfficialSources(curated);
  void appConfig.legalStreamSourceMode;
  return official;
}

/** True bila pertandingan punya minimal satu sumber legal GRATIS (free/FTA). */
export const hasFreeSource = (sources: LegalStreamSource[]): boolean =>
  sources.some((s) => s.accessType === 'free' || s.accessType === 'free_to_air');
