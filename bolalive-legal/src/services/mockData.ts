import type {
  FormResult,
  League,
  LegalStreamSource,
  Lineup,
  Match,
  MatchEvent,
  MatchStatistic,
  NewsItem,
  SquadPlayer,
  Standing,
  Team,
  TopScorer,
} from '../types/football';

/**
 * MOCK DATA — dipakai selama API key belum tersedia.
 * Tanggal dihitung relatif terhadap "hari ini" agar layar Live/Jadwal
 * selalu terisi saat aplikasi dijalankan.
 *
 * Nama pemain adalah fiktif. Nama platform siaran adalah CONTOH —
 * verifikasi pemegang hak siar resmi sebelum dipakai di produksi.
 */

/** ISO time pada offset hari tertentu dari sekarang (jam lokal). */
const at = (dayOffset: number, hour: number, minute = 0): string => {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

const MOCK_RIGHTS_NOTE =
  'Data contoh (mock) untuk pengembangan. Verifikasi pemegang hak siar resmi di wilayah Anda sebelum rilis produksi.';

// ---------------------------------------------------------------------------
// Tim
// ---------------------------------------------------------------------------

export const MOCK_TEAMS: Record<string, Team> = {
  mci: { id: 'mci', name: 'Manchester City', shortName: 'MCI', country: 'Inggris', primaryColor: '#6CABDD', stadium: 'Etihad Stadium', coach: 'H. Vermeer' },
  ars: { id: 'ars', name: 'Arsenal', shortName: 'ARS', country: 'Inggris', primaryColor: '#EF0107', stadium: 'Emirates Stadium', coach: 'D. Whitfield', foundedYear: 1886 },
  liv: { id: 'liv', name: 'Liverpool', shortName: 'LIV', country: 'Inggris', primaryColor: '#C8102E', stadium: 'Anfield', coach: 'J. Brandt' },
  che: { id: 'che', name: 'Chelsea', shortName: 'CHE', country: 'Inggris', primaryColor: '#034694', stadium: 'Stamford Bridge', coach: 'P. Marino' },
  mun: { id: 'mun', name: 'Manchester United', shortName: 'MUN', country: 'Inggris', primaryColor: '#DA291C', stadium: 'Old Trafford', coach: 'R. Sandberg' },
  tot: { id: 'tot', name: 'Tottenham Hotspur', shortName: 'TOT', country: 'Inggris', primaryColor: '#132257', stadium: 'Tottenham Hotspur Stadium', coach: 'A. Costa' },
  new: { id: 'new', name: 'Newcastle United', shortName: 'NEW', country: 'Inggris', primaryColor: '#241F20', stadium: "St James' Park", coach: 'K. Larsen' },
  avl: { id: 'avl', name: 'Aston Villa', shortName: 'AVL', country: 'Inggris', primaryColor: '#670E36', stadium: 'Villa Park', coach: 'M. Duarte' },
  rma: { id: 'rma', name: 'Real Madrid', shortName: 'RMA', country: 'Spanyol', primaryColor: '#FEBE10', stadium: 'Santiago Bernabéu', coach: 'L. Herrera' },
  fcb: { id: 'fcb', name: 'FC Barcelona', shortName: 'FCB', country: 'Spanyol', primaryColor: '#A50044', stadium: 'Camp Nou', coach: 'X. Puig' },
  atm: { id: 'atm', name: 'Atlético Madrid', shortName: 'ATM', country: 'Spanyol', primaryColor: '#CB3524', stadium: 'Metropolitano', coach: 'F. Ibáñez' },
  sev: { id: 'sev', name: 'Sevilla', shortName: 'SEV', country: 'Spanyol', primaryColor: '#F43333', stadium: 'Ramón Sánchez-Pizjuán', coach: 'G. Morales' },
  int: { id: 'int', name: 'Inter Milan', shortName: 'INT', country: 'Italia', primaryColor: '#0068A8', stadium: 'San Siro', coach: 'S. Ricci' },
  juv: { id: 'juv', name: 'Juventus', shortName: 'JUV', country: 'Italia', primaryColor: '#000000', stadium: 'Allianz Stadium', coach: 'E. Colombo' },
  mil: { id: 'mil', name: 'AC Milan', shortName: 'MIL', country: 'Italia', primaryColor: '#FB090B', stadium: 'San Siro', coach: 'V. Greco' },
  nap: { id: 'nap', name: 'Napoli', shortName: 'NAP', country: 'Italia', primaryColor: '#12A0D7', stadium: 'Stadio Diego Armando Maradona', coach: 'T. Esposito' },
  bay: { id: 'bay', name: 'Bayern München', shortName: 'BAY', country: 'Jerman', primaryColor: '#DC052D', stadium: 'Allianz Arena', coach: 'W. Hoffmann' },
  bvb: { id: 'bvb', name: 'Borussia Dortmund', shortName: 'BVB', country: 'Jerman', primaryColor: '#FDE100', stadium: 'Signal Iduna Park', coach: 'N. Krause' },
  psj: { id: 'psj', name: 'Persija Jakarta', shortName: 'PSJ', country: 'Indonesia', primaryColor: '#FF6B00', stadium: 'Stadion Utama GBK', coach: 'B. Hartono', foundedYear: 1928 },
  psb: { id: 'psb', name: 'Persib Bandung', shortName: 'PSB', country: 'Indonesia', primaryColor: '#1D4ED8', stadium: 'Stadion Si Jalak Harupat', coach: 'A. Wirawan', foundedYear: 1933 },
  bali: { id: 'bali', name: 'Bali United', shortName: 'BAL', country: 'Indonesia', primaryColor: '#C8102E', stadium: 'Stadion Kapten I Wayan Dipta', coach: 'S. Mahendra' },
  are: { id: 'are', name: 'Arema FC', shortName: 'ARE', country: 'Indonesia', primaryColor: '#153E90', stadium: 'Stadion Kanjuruhan', coach: 'D. Prasetya' },
};

// ---------------------------------------------------------------------------
// Liga
// ---------------------------------------------------------------------------

export const MOCK_LEAGUES: League[] = [
  { id: 'epl', name: 'Premier League', country: 'Inggris', season: '2025/2026', isPopular: true },
  { id: 'laliga', name: 'La Liga', country: 'Spanyol', season: '2025/2026', isPopular: true },
  { id: 'seriea', name: 'Serie A', country: 'Italia', season: '2025/2026', isPopular: false },
  { id: 'bundesliga', name: 'Bundesliga', country: 'Jerman', season: '2025/2026', isPopular: false },
  { id: 'ucl', name: 'UEFA Champions League', country: 'Eropa', season: '2025/2026', isPopular: true },
  { id: 'liga1id', name: 'BRI Liga 1', country: 'Indonesia', season: '2025/2026', isPopular: true },
];

export const MOCK_LEAGUE_TEAM_IDS: Record<string, string[]> = {
  epl: ['mci', 'ars', 'liv', 'che', 'mun', 'tot', 'new', 'avl'],
  laliga: ['rma', 'fcb', 'atm', 'sev'],
  seriea: ['int', 'juv', 'mil', 'nap'],
  bundesliga: ['bay', 'bvb'],
  ucl: ['mci', 'ars', 'rma', 'fcb', 'int', 'bay'],
  liga1id: ['psj', 'psb', 'bali', 'are'],
};

// ---------------------------------------------------------------------------
// Pertandingan
// ---------------------------------------------------------------------------

const t = MOCK_TEAMS;

export const MOCK_MATCHES: Match[] = [
  // --- LIVE hari ini ---
  {
    id: 'm-live-1', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 30',
    kickoffIso: at(0, new Date().getHours() - 1, 0), status: 'live', minute: 63,
    venue: 'Emirates Stadium', referee: 'M. Turner',
    homeTeam: t.ars, awayTeam: t.liv, score: { home: 2, away: 1 }, hasLegalStream: true,
  },
  {
    id: 'm-live-2', leagueId: 'liga1id', leagueName: 'BRI Liga 1', round: 'Pekan 29',
    kickoffIso: at(0, new Date().getHours(), 0), status: 'live', minute: 37,
    venue: 'Stadion Utama GBK', referee: 'Y. Pramana',
    homeTeam: t.psj, awayTeam: t.psb, score: { home: 1, away: 0 }, hasLegalStream: true,
  },

  // --- Terjadwal hari ini ---
  {
    id: 'm-today-1', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 30',
    kickoffIso: at(0, 22, 0), status: 'scheduled',
    venue: 'Etihad Stadium', referee: 'S. Hooper',
    homeTeam: t.mci, awayTeam: t.che, hasLegalStream: false,
  },
  {
    id: 'm-today-2', leagueId: 'laliga', leagueName: 'La Liga', round: 'Jornada 29',
    kickoffIso: at(0, 23, 30), status: 'scheduled',
    venue: 'Santiago Bernabéu', referee: 'C. Del Río',
    homeTeam: t.rma, awayTeam: t.fcb, hasLegalStream: true,
  },
  {
    id: 'm-today-3', leagueId: 'liga1id', leagueName: 'BRI Liga 1', round: 'Pekan 29',
    kickoffIso: at(0, 20, 30), status: 'scheduled',
    venue: 'Stadion Kapten I Wayan Dipta',
    homeTeam: t.bali, awayTeam: t.are, hasLegalStream: true,
  },

  // --- Selesai hari ini ---
  {
    id: 'm-ft-1', leagueId: 'seriea', leagueName: 'Serie A', round: 'Giornata 31',
    kickoffIso: at(0, 18, 30), status: 'full_time',
    venue: 'San Siro', referee: 'L. Bonetti',
    homeTeam: t.int, awayTeam: t.juv, score: { home: 1, away: 1 }, hasLegalStream: false,
  },

  // --- Besok & lusa ---
  {
    id: 'm-up-2', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 30',
    kickoffIso: at(1, 21, 0), status: 'scheduled',
    venue: 'Old Trafford',
    homeTeam: t.mun, awayTeam: t.tot, hasLegalStream: false,
  },
  {
    id: 'm-up-3', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 30',
    kickoffIso: at(1, 23, 30), status: 'scheduled',
    venue: "St James' Park",
    homeTeam: t.new, awayTeam: t.avl, hasLegalStream: false,
  },
  {
    id: 'm-up-1', leagueId: 'ucl', leagueName: 'UEFA Champions League', round: 'Perempat Final — Leg 1',
    kickoffIso: at(2, 2, 0), status: 'scheduled',
    venue: 'Etihad Stadium',
    homeTeam: t.mci, awayTeam: t.rma, hasLegalStream: true,
  },
  {
    id: 'm-up-4', leagueId: 'seriea', leagueName: 'Serie A', round: 'Giornata 32',
    kickoffIso: at(2, 1, 45), status: 'scheduled',
    venue: 'San Siro',
    homeTeam: t.mil, awayTeam: t.nap, hasLegalStream: false,
  },
  {
    id: 'm-up-5', leagueId: 'liga1id', leagueName: 'BRI Liga 1', round: 'Pekan 30',
    kickoffIso: at(3, 19, 0), status: 'scheduled',
    venue: 'Stadion Si Jalak Harupat',
    homeTeam: t.psb, awayTeam: t.bali, hasLegalStream: false,
  },

  // --- Hasil beberapa hari terakhir ---
  {
    id: 'm-past-3', leagueId: 'bundesliga', leagueName: 'Bundesliga', round: 'Spieltag 30',
    kickoffIso: at(-1, 23, 30), status: 'full_time',
    venue: 'Allianz Arena',
    homeTeam: t.bay, awayTeam: t.bvb, score: { home: 3, away: 2 }, hasLegalStream: false,
  },
  {
    id: 'm-past-4', leagueId: 'laliga', leagueName: 'La Liga', round: 'Jornada 28',
    kickoffIso: at(-3, 22, 0), status: 'full_time',
    venue: 'Camp Nou',
    homeTeam: t.fcb, awayTeam: t.sev, score: { home: 2, away: 0 }, hasLegalStream: false,
  },
  {
    id: 'm-past-5', leagueId: 'liga1id', leagueName: 'BRI Liga 1', round: 'Pekan 28',
    kickoffIso: at(-5, 19, 0), status: 'full_time',
    venue: 'Stadion Kanjuruhan',
    homeTeam: t.are, awayTeam: t.psj, score: { home: 0, away: 2 }, hasLegalStream: false,
  },
  {
    id: 'm-past-6', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 29',
    kickoffIso: at(-7, 22, 0), status: 'full_time',
    venue: 'Etihad Stadium',
    homeTeam: t.mci, awayTeam: t.ars, score: { home: 4, away: 1 }, hasLegalStream: false,
  },

  // --- Head-to-head lama (untuk H2H Arsenal vs Liverpool) ---
  {
    id: 'm-h2h-1', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 12',
    kickoffIso: at(-120, 22, 0), status: 'full_time',
    venue: 'Anfield',
    homeTeam: t.liv, awayTeam: t.ars, score: { home: 1, away: 1 }, hasLegalStream: false,
  },
  {
    id: 'm-h2h-2', leagueId: 'epl', leagueName: 'Premier League', round: 'Pekan 31 (musim lalu)',
    kickoffIso: at(-300, 22, 0), status: 'full_time',
    venue: 'Emirates Stadium',
    homeTeam: t.ars, awayTeam: t.liv, score: { home: 2, away: 0 }, hasLegalStream: false,
  },
  {
    id: 'm-h2h-3', leagueId: 'liga1id', leagueName: 'BRI Liga 1', round: 'Pekan 12 (putaran 1)',
    kickoffIso: at(-140, 19, 0), status: 'full_time',
    venue: 'Stadion Si Jalak Harupat',
    homeTeam: t.psb, awayTeam: t.psj, score: { home: 2, away: 2 }, hasLegalStream: false,
  },
];

// ---------------------------------------------------------------------------
// Statistik pertandingan
// ---------------------------------------------------------------------------

export const MOCK_STATISTICS: Record<string, MatchStatistic> = {
  'm-live-1': {
    matchId: 'm-live-1',
    stats: [
      { key: 'possession', label: 'Penguasaan Bola', home: 54, away: 46, unit: '%' },
      { key: 'shots', label: 'Tembakan', home: 13, away: 9, unit: 'count' },
      { key: 'shots_on_target', label: 'Tembakan Tepat Sasaran', home: 6, away: 3, unit: 'count' },
      { key: 'corners', label: 'Sepak Pojok', home: 7, away: 4, unit: 'count' },
      { key: 'fouls', label: 'Pelanggaran', home: 8, away: 11, unit: 'count' },
      { key: 'yellow_cards', label: 'Kartu Kuning', home: 1, away: 2, unit: 'count' },
      { key: 'red_cards', label: 'Kartu Merah', home: 0, away: 0, unit: 'count' },
      { key: 'passes', label: 'Total Umpan', home: 428, away: 366, unit: 'count' },
      { key: 'pass_accuracy', label: 'Akurasi Umpan', home: 87, away: 82, unit: '%' },
      { key: 'xg', label: 'Expected Goals (xG)', home: 2.1, away: 1.3, unit: 'xg' },
    ],
  },
  'm-live-2': {
    matchId: 'm-live-2',
    stats: [
      { key: 'possession', label: 'Penguasaan Bola', home: 48, away: 52, unit: '%' },
      { key: 'shots', label: 'Tembakan', home: 7, away: 6, unit: 'count' },
      { key: 'shots_on_target', label: 'Tembakan Tepat Sasaran', home: 3, away: 2, unit: 'count' },
      { key: 'corners', label: 'Sepak Pojok', home: 3, away: 5, unit: 'count' },
      { key: 'fouls', label: 'Pelanggaran', home: 9, away: 7, unit: 'count' },
      { key: 'yellow_cards', label: 'Kartu Kuning', home: 0, away: 1, unit: 'count' },
      { key: 'red_cards', label: 'Kartu Merah', home: 0, away: 0, unit: 'count' },
      { key: 'passes', label: 'Total Umpan', home: 210, away: 246, unit: 'count' },
      { key: 'pass_accuracy', label: 'Akurasi Umpan', home: 78, away: 81, unit: '%' },
      { key: 'xg', label: 'Expected Goals (xG)', home: 0.9, away: 0.7, unit: 'xg' },
    ],
  },
  'm-ft-1': {
    matchId: 'm-ft-1',
    stats: [
      { key: 'possession', label: 'Penguasaan Bola', home: 51, away: 49, unit: '%' },
      { key: 'shots', label: 'Tembakan', home: 11, away: 12, unit: 'count' },
      { key: 'shots_on_target', label: 'Tembakan Tepat Sasaran', home: 4, away: 5, unit: 'count' },
      { key: 'corners', label: 'Sepak Pojok', home: 5, away: 6, unit: 'count' },
      { key: 'fouls', label: 'Pelanggaran', home: 13, away: 14, unit: 'count' },
      { key: 'yellow_cards', label: 'Kartu Kuning', home: 3, away: 2, unit: 'count' },
      { key: 'red_cards', label: 'Kartu Merah', home: 0, away: 1, unit: 'count' },
      { key: 'passes', label: 'Total Umpan', home: 489, away: 471, unit: 'count' },
      { key: 'pass_accuracy', label: 'Akurasi Umpan', home: 86, away: 84, unit: '%' },
      { key: 'xg', label: 'Expected Goals (xG)', home: 1.4, away: 1.6, unit: 'xg' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Event pertandingan
// ---------------------------------------------------------------------------

export const MOCK_EVENTS: Record<string, MatchEvent[]> = {
  'm-live-1': [
    { id: 'e1', matchId: 'm-live-1', minute: 12, type: 'goal', teamId: 'ars', playerName: 'C. Laurent', assistName: 'M. Reyes' },
    { id: 'e2', matchId: 'm-live-1', minute: 28, type: 'yellow_card', teamId: 'liv', playerName: "D. O'Rourke", detail: 'Tekel keras' },
    { id: 'e3', matchId: 'm-live-1', minute: 41, type: 'goal', teamId: 'liv', playerName: 'V. Petrov', assistName: 'L. Moreau' },
    { id: 'e4', matchId: 'm-live-1', minute: 45, extraMinute: 1, type: 'var', teamId: 'ars', playerName: 'Wasit', detail: 'Tinjauan VAR: handball di kotak penalti — penalti diberikan' },
    { id: 'e5', matchId: 'm-live-1', minute: 45, extraMinute: 2, type: 'penalty_goal', teamId: 'ars', playerName: 'P. Björk', detail: 'Penalti setelah tinjauan VAR' },
    { id: 'e6', matchId: 'm-live-1', minute: 52, type: 'yellow_card', teamId: 'ars', playerName: 'S. Novak' },
    { id: 'e7', matchId: 'm-live-1', minute: 58, type: 'substitution', teamId: 'liv', playerName: 'K. Yamamoto', playerInName: 'G. Costa', playerOutName: 'K. Yamamoto' },
    { id: 'e8', matchId: 'm-live-1', minute: 61, type: 'yellow_card', teamId: 'liv', playerName: 'M. Toure' },
  ],
  'm-live-2': [
    { id: 'e9', matchId: 'm-live-2', minute: 23, type: 'goal', teamId: 'psj', playerName: 'R. Saputra', assistName: 'D. Maulana' },
    { id: 'e10', matchId: 'm-live-2', minute: 35, type: 'yellow_card', teamId: 'psb', playerName: 'A. Nugraha', detail: 'Protes berlebihan' },
  ],
  'm-ft-1': [
    { id: 'e11', matchId: 'm-ft-1', minute: 19, type: 'goal', teamId: 'int', playerName: 'F. Marchetti', assistName: 'A. Santoro' },
    { id: 'e12', matchId: 'm-ft-1', minute: 44, type: 'yellow_card', teamId: 'juv', playerName: 'R. Gallo' },
    { id: 'e13', matchId: 'm-ft-1', minute: 67, type: 'penalty_goal', teamId: 'juv', playerName: 'M. Ferraro', detail: 'Penalti' },
    { id: 'e14', matchId: 'm-ft-1', minute: 83, type: 'red_card', teamId: 'juv', playerName: 'S. De Luca', detail: 'Kartu kuning kedua' },
    { id: 'e15', matchId: 'm-ft-1', minute: 71, type: 'substitution', teamId: 'int', playerName: 'A. Santoro', playerInName: 'G. Bruno', playerOutName: 'A. Santoro' },
  ],
};

// ---------------------------------------------------------------------------
// Line-up (nama pemain fiktif)
// ---------------------------------------------------------------------------

export const MOCK_LINEUPS: Record<string, Lineup[]> = {
  'm-live-1': [
    {
      matchId: 'm-live-1', teamId: 'ars', formation: '4-3-3', coach: 'D. Whitfield',
      startingXI: [
        { shirtNumber: 1, name: 'T. Whitmore', position: 'GK' },
        { shirtNumber: 2, name: 'K. Osei', position: 'DF' },
        { shirtNumber: 4, name: 'L. Bennett', position: 'DF' },
        { shirtNumber: 5, name: 'R. Calloway', position: 'DF' },
        { shirtNumber: 3, name: 'J. Furlong', position: 'DF' },
        { shirtNumber: 8, name: 'S. Novak', position: 'MF' },
        { shirtNumber: 10, name: 'M. Reyes', position: 'MF' },
        { shirtNumber: 6, name: 'D. Adeyemi', position: 'MF' },
        { shirtNumber: 7, name: 'C. Laurent', position: 'FW' },
        { shirtNumber: 9, name: 'P. Björk', position: 'FW' },
        { shirtNumber: 11, name: 'E. Mensah', position: 'FW' },
      ],
      substitutes: [
        { shirtNumber: 13, name: 'G. Hartley', position: 'GK' },
        { shirtNumber: 15, name: 'O. Diallo', position: 'DF' },
        { shirtNumber: 18, name: 'F. Zima', position: 'MF' },
        { shirtNumber: 21, name: 'N. Barros', position: 'MF' },
        { shirtNumber: 19, name: 'H. Sato', position: 'FW' },
      ],
    },
    {
      matchId: 'm-live-1', teamId: 'liv', formation: '4-2-3-1', coach: 'J. Brandt',
      startingXI: [
        { shirtNumber: 1, name: 'A. Kovács', position: 'GK' },
        { shirtNumber: 2, name: 'B. Ferreira', position: 'DF' },
        { shirtNumber: 4, name: 'J. Lindqvist', position: 'DF' },
        { shirtNumber: 5, name: 'M. Toure', position: 'DF' },
        { shirtNumber: 3, name: 'C. Weber', position: 'DF' },
        { shirtNumber: 6, name: 'R. Silva', position: 'MF' },
        { shirtNumber: 8, name: "D. O'Rourke", position: 'MF' },
        { shirtNumber: 10, name: 'K. Yamamoto', position: 'MF' },
        { shirtNumber: 7, name: 'L. Moreau', position: 'FW' },
        { shirtNumber: 9, name: 'V. Petrov', position: 'FW' },
        { shirtNumber: 11, name: 'S. Ndiaye', position: 'FW' },
      ],
      substitutes: [
        { shirtNumber: 13, name: 'P. Walsh', position: 'GK' },
        { shirtNumber: 16, name: 'T. Eriksson', position: 'DF' },
        { shirtNumber: 17, name: 'G. Costa', position: 'MF' },
        { shirtNumber: 20, name: 'I. Popov', position: 'MF' },
        { shirtNumber: 22, name: 'J. Mba', position: 'FW' },
      ],
    },
  ],
  'm-live-2': [
    {
      matchId: 'm-live-2', teamId: 'psj', formation: '4-4-2', coach: 'B. Hartono',
      startingXI: [
        { shirtNumber: 1, name: 'A. Wibisono', position: 'GK' },
        { shirtNumber: 2, name: 'R. Pratama', position: 'DF' },
        { shirtNumber: 4, name: 'F. Hidayat', position: 'DF' },
        { shirtNumber: 5, name: 'Y. Kurnia', position: 'DF' },
        { shirtNumber: 3, name: 'B. Santoso', position: 'DF' },
        { shirtNumber: 8, name: 'D. Maulana', position: 'MF' },
        { shirtNumber: 6, name: 'G. Simanjuntak', position: 'MF' },
        { shirtNumber: 10, name: 'T. Prakoso', position: 'MF' },
        { shirtNumber: 7, name: 'K. Tanaka', position: 'MF' },
        { shirtNumber: 9, name: 'R. Saputra', position: 'FW' },
        { shirtNumber: 11, name: 'E. Silva', position: 'FW' },
      ],
      substitutes: [
        { shirtNumber: 12, name: 'N. Ramadhan', position: 'GK' },
        { shirtNumber: 14, name: 'S. Lubis', position: 'DF' },
        { shirtNumber: 16, name: 'W. Gunawan', position: 'MF' },
        { shirtNumber: 18, name: 'J. Costa', position: 'FW' },
        { shirtNumber: 20, name: 'H. Firmansyah', position: 'FW' },
      ],
    },
    {
      matchId: 'm-live-2', teamId: 'psb', formation: '4-3-3', coach: 'A. Wirawan',
      startingXI: [
        { shirtNumber: 1, name: 'D. Cahyadi', position: 'GK' },
        { shirtNumber: 2, name: 'M. Akbar', position: 'DF' },
        { shirtNumber: 4, name: 'I. Setiawan', position: 'DF' },
        { shirtNumber: 5, name: 'L. Fernandes', position: 'DF' },
        { shirtNumber: 3, name: 'A. Nugraha', position: 'DF' },
        { shirtNumber: 8, name: 'P. Wijaya', position: 'MF' },
        { shirtNumber: 6, name: 'C. Mendoza', position: 'MF' },
        { shirtNumber: 10, name: 'R. Hakim', position: 'MF' },
        { shirtNumber: 7, name: 'F. Ambarita', position: 'FW' },
        { shirtNumber: 9, name: 'O. Traoré', position: 'FW' },
        { shirtNumber: 11, name: 'V. Nascimento', position: 'FW' },
      ],
      substitutes: [
        { shirtNumber: 12, name: 'T. Suryana', position: 'GK' },
        { shirtNumber: 15, name: 'Z. Fadillah', position: 'DF' },
        { shirtNumber: 17, name: 'Q. Ballo', position: 'MF' },
        { shirtNumber: 19, name: 'U. Hamid', position: 'MF' },
        { shirtNumber: 21, name: 'E. Prabowo', position: 'FW' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Form 5 pertandingan terakhir per tim
// ---------------------------------------------------------------------------

export const MOCK_FORMS: Record<string, FormResult[]> = {
  mci: ['W', 'W', 'W', 'D', 'W'],
  ars: ['W', 'W', 'D', 'L', 'W'],
  liv: ['W', 'D', 'W', 'W', 'L'],
  che: ['L', 'W', 'D', 'W', 'W'],
  mun: ['L', 'D', 'W', 'L', 'D'],
  tot: ['W', 'L', 'W', 'D', 'L'],
  rma: ['W', 'W', 'W', 'W', 'D'],
  fcb: ['W', 'W', 'D', 'W', 'W'],
  int: ['D', 'W', 'W', 'D', 'W'],
  juv: ['W', 'D', 'L', 'W', 'D'],
  bay: ['W', 'W', 'L', 'W', 'W'],
  bvb: ['D', 'W', 'W', 'L', 'W'],
  psj: ['W', 'W', 'D', 'W', 'L'],
  psb: ['W', 'D', 'W', 'W', 'W'],
  bali: ['W', 'L', 'W', 'D', 'W'],
  are: ['L', 'L', 'D', 'W', 'L'],
};

// ---------------------------------------------------------------------------
// Klasemen
// ---------------------------------------------------------------------------

const standingRow = (
  leagueId: string,
  position: number,
  teamId: string,
  played: number,
  won: number,
  draw: number,
  lost: number,
  goalsFor: number,
  goalsAgainst: number,
): Standing => ({
  leagueId,
  position,
  team: t[teamId],
  played,
  won,
  draw,
  lost,
  goalsFor,
  goalsAgainst,
  goalDifference: goalsFor - goalsAgainst,
  points: won * 3 + draw,
  form: MOCK_FORMS[teamId] ?? [],
});

export const MOCK_STANDINGS: Record<string, Standing[]> = {
  epl: [
    standingRow('epl', 1, 'mci', 30, 22, 5, 3, 71, 25),
    standingRow('epl', 2, 'ars', 30, 21, 6, 3, 68, 28),
    standingRow('epl', 3, 'liv', 30, 20, 7, 3, 70, 30),
    standingRow('epl', 4, 'che', 30, 16, 8, 6, 55, 35),
    standingRow('epl', 5, 'new', 30, 14, 9, 7, 48, 38),
    standingRow('epl', 6, 'tot', 30, 13, 8, 9, 52, 44),
    standingRow('epl', 7, 'avl', 30, 12, 9, 9, 44, 40),
    standingRow('epl', 8, 'mun', 30, 11, 8, 11, 40, 42),
  ],
  laliga: [
    standingRow('laliga', 1, 'rma', 29, 22, 4, 3, 66, 24),
    standingRow('laliga', 2, 'fcb', 29, 21, 5, 3, 72, 30),
    standingRow('laliga', 3, 'atm', 29, 17, 7, 5, 48, 27),
    standingRow('laliga', 4, 'sev', 29, 11, 8, 10, 38, 36),
  ],
  liga1id: [
    standingRow('liga1id', 1, 'psb', 28, 18, 6, 4, 49, 22),
    standingRow('liga1id', 2, 'bali', 28, 16, 7, 5, 44, 26),
    standingRow('liga1id', 3, 'psj', 28, 15, 8, 5, 42, 25),
    standingRow('liga1id', 4, 'are', 28, 10, 6, 12, 33, 38),
  ],
};

// ---------------------------------------------------------------------------
// Top skor (pemain fiktif)
// ---------------------------------------------------------------------------

export const MOCK_TOP_SCORERS: Record<string, TopScorer[]> = {
  epl: [
    { playerName: 'E. Mensah', teamId: 'ars', teamName: 'Arsenal', goals: 19, assists: 7 },
    { playerName: 'V. Petrov', teamId: 'liv', teamName: 'Liverpool', goals: 17, assists: 5 },
    { playerName: 'H. Duarte', teamId: 'mci', teamName: 'Manchester City', goals: 16, assists: 9 },
    { playerName: 'R. Vance', teamId: 'che', teamName: 'Chelsea', goals: 12, assists: 4 },
    { playerName: 'S. Ndiaye', teamId: 'liv', teamName: 'Liverpool', goals: 11, assists: 8 },
  ],
  liga1id: [
    { playerName: 'R. Saputra', teamId: 'psj', teamName: 'Persija Jakarta', goals: 14, assists: 3 },
    { playerName: 'O. Traoré', teamId: 'psb', teamName: 'Persib Bandung', goals: 13, assists: 6 },
    { playerName: 'G. Pereira', teamId: 'bali', teamName: 'Bali United', goals: 11, assists: 2 },
  ],
};

// ---------------------------------------------------------------------------
// Skuad (contoh, hanya untuk beberapa tim)
// ---------------------------------------------------------------------------

export const MOCK_SQUADS: Record<string, SquadPlayer[]> = {
  ars: [
    { name: 'T. Whitmore', position: 'GK', shirtNumber: 1, nationality: 'Inggris' },
    { name: 'K. Osei', position: 'DF', shirtNumber: 2, nationality: 'Ghana' },
    { name: 'L. Bennett', position: 'DF', shirtNumber: 4, nationality: 'Inggris' },
    { name: 'R. Calloway', position: 'DF', shirtNumber: 5, nationality: 'Irlandia' },
    { name: 'J. Furlong', position: 'DF', shirtNumber: 3, nationality: 'Inggris' },
    { name: 'S. Novak', position: 'MF', shirtNumber: 8, nationality: 'Kroasia' },
    { name: 'M. Reyes', position: 'MF', shirtNumber: 10, nationality: 'Spanyol' },
    { name: 'D. Adeyemi', position: 'MF', shirtNumber: 6, nationality: 'Nigeria' },
    { name: 'C. Laurent', position: 'FW', shirtNumber: 7, nationality: 'Prancis' },
    { name: 'P. Björk', position: 'FW', shirtNumber: 9, nationality: 'Swedia' },
    { name: 'E. Mensah', position: 'FW', shirtNumber: 11, nationality: 'Ghana' },
  ],
  psj: [
    { name: 'A. Wibisono', position: 'GK', shirtNumber: 1, nationality: 'Indonesia' },
    { name: 'R. Pratama', position: 'DF', shirtNumber: 2, nationality: 'Indonesia' },
    { name: 'F. Hidayat', position: 'DF', shirtNumber: 4, nationality: 'Indonesia' },
    { name: 'Y. Kurnia', position: 'DF', shirtNumber: 5, nationality: 'Indonesia' },
    { name: 'B. Santoso', position: 'DF', shirtNumber: 3, nationality: 'Indonesia' },
    { name: 'D. Maulana', position: 'MF', shirtNumber: 8, nationality: 'Indonesia' },
    { name: 'G. Simanjuntak', position: 'MF', shirtNumber: 6, nationality: 'Indonesia' },
    { name: 'T. Prakoso', position: 'MF', shirtNumber: 10, nationality: 'Indonesia' },
    { name: 'K. Tanaka', position: 'MF', shirtNumber: 7, nationality: 'Jepang' },
    { name: 'R. Saputra', position: 'FW', shirtNumber: 9, nationality: 'Indonesia' },
    { name: 'E. Silva', position: 'FW', shirtNumber: 11, nationality: 'Brasil' },
  ],
};

// ---------------------------------------------------------------------------
// Sumber nonton legal (terkurasi manual — mode LEGAL_STREAM_SOURCE_MODE=manual)
// ---------------------------------------------------------------------------

export const MOCK_LEGAL_SOURCES: LegalStreamSource[] = [
  {
    id: 'ls-1',
    matchId: 'm-live-2',
    platformName: 'Indosiar (contoh FTA)',
    officialUrl: 'https://www.indosiar.com',
    accessType: 'free_to_air',
    region: 'ID',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(-1, 9, 0),
  },
  {
    id: 'ls-2',
    matchId: 'm-live-2',
    platformName: 'Vidio (contoh)',
    officialUrl: 'https://www.vidio.com',
    accessType: 'free',
    region: 'ID',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(-1, 9, 0),
  },
  {
    id: 'ls-3',
    matchId: 'm-live-1',
    platformName: 'Vidio Premier (contoh)',
    officialUrl: 'https://www.vidio.com',
    accessType: 'subscription',
    region: 'ID',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(-2, 14, 0),
  },
  {
    id: 'ls-4',
    matchId: 'm-today-2',
    platformName: 'beIN Sports Connect (contoh)',
    officialUrl: 'https://connect.beinsports.com',
    accessType: 'subscription',
    region: 'ID, MY, SG',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(-1, 16, 0),
  },
  {
    id: 'ls-5',
    matchId: 'm-today-3',
    platformName: 'Indosiar (contoh FTA)',
    officialUrl: 'https://www.indosiar.com',
    accessType: 'free_to_air',
    region: 'ID',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(0, 8, 0),
  },
  {
    id: 'ls-6',
    matchId: 'm-up-1',
    platformName: 'Platform Hak Siar UCL (contoh)',
    officialUrl: 'https://www.uefa.com/uefachampionsleague',
    accessType: 'login_required',
    region: 'ID',
    rightsNote: MOCK_RIGHTS_NOTE,
    isOfficial: true,
    lastVerifiedAt: at(-1, 10, 0),
  },

  // Dua entri di bawah SENGAJA tidak valid untuk menguji validateLegalSource():
  // keduanya harus otomatis tersaring dan tidak pernah tampil di UI.
  {
    id: 'ls-invalid-1',
    matchId: 'm-live-1',
    platformName: 'Mirror HD (tidak resmi)',
    officialUrl: 'https://mirror-stream.example/watch/123',
    accessType: 'free',
    region: 'Global',
    rightsNote: 'Tanpa lisensi',
    isOfficial: false,
    lastVerifiedAt: at(-10, 0, 0),
  },
  {
    id: 'ls-invalid-2',
    matchId: 'm-today-1',
    platformName: 'Situs Bajakan (contoh blacklist)',
    officialUrl: 'https://pirate-football.example/live',
    accessType: 'free',
    region: 'Global',
    rightsNote: 'Tanpa lisensi',
    isOfficial: true,
    lastVerifiedAt: at(-10, 0, 0),
  },
];

// ---------------------------------------------------------------------------
// Berita / highlight resmi (contoh netral)
// ---------------------------------------------------------------------------

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Jadwal resmi pekan ke-30 Premier League dirilis',
    summary:
      'Operator liga mengumumkan jadwal lengkap pekan ke-30 beserta perubahan jam kick-off untuk kebutuhan siaran resmi.',
    sourceName: 'Situs Resmi Premier League',
    officialUrl: 'https://www.premierleague.com',
    publishedAtIso: at(0, 8, 0),
    isOfficial: true,
  },
  {
    id: 'n2',
    title: 'Highlight resmi: Bayern München 3-2 Borussia Dortmund',
    summary:
      'Cuplikan resmi Der Klassiker tersedia di kanal resmi liga. Lima gol tercipta dalam laga yang berlangsung ketat.',
    sourceName: 'Kanal Resmi Bundesliga',
    officialUrl: 'https://www.bundesliga.com',
    publishedAtIso: at(-1, 23, 55),
    isOfficial: true,
  },
  {
    id: 'n3',
    title: 'BRI Liga 1: daftar stadion pekan ke-30 diumumkan',
    summary:
      'Operator kompetisi mengonfirmasi venue untuk pekan ke-30, termasuk penyesuaian jadwal karena agenda tim nasional.',
    sourceName: 'Situs Resmi Liga 1',
    officialUrl: 'https://www.ligaindonesiabaru.com',
    publishedAtIso: at(0, 10, 30),
    isOfficial: true,
  },
  {
    id: 'n4',
    title: 'UEFA umumkan wasit perempat final Liga Champions',
    summary:
      'Daftar pengadil untuk leg pertama perempat final resmi dipublikasikan melalui situs UEFA.',
    sourceName: 'UEFA.com',
    officialUrl: 'https://www.uefa.com',
    publishedAtIso: at(-1, 15, 0),
    isOfficial: true,
  },
];
