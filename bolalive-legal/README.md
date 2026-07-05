# ⚽ BolaLive Legal

Aplikasi mobile (React Native + Expo + TypeScript) untuk mengikuti sepak bola secara **legal**:
jadwal, live score, statistik, klasemen, line-up, event pertandingan, informasi tim,
berita/highlight resmi, dan tautan nonton **hanya dari platform resmi pemegang hak siar**.

> **Prinsip utama:** aplikasi ini TIDAK mencari, men-scraping, menyimpan, atau mengarahkan
> pengguna ke situs streaming bajakan/ilegal/mirror. Jika tidak ada siaran legal gratis,
> aplikasi menampilkan pesan: *"Link nonton legal gratis belum tersedia untuk wilayah Anda."*

---

## 1. Fitur Utama

| Fitur | Keterangan |
|---|---|
| **Home** | Pertandingan live, jadwal terdekat, liga populer, berita resmi, filter liga |
| **Matches** | Daftar pertandingan per tanggal (-3 s/d +3 hari) dengan filter liga |
| **Match Detail** | Skor, status, stadion, wasit, kick-off, ronde, statistik (possession, shots, xG, dll.), line-up, event (gol/kartu/substitusi/VAR), head-to-head, form 5 laga |
| **Watch (Nonton Legal)** | Hanya sumber resmi: platform, tipe akses (gratis/FTA/berlangganan/perlu login), wilayah, catatan hak siar, tombol "Buka Sumber Resmi" |
| **Leagues** | Daftar liga → jadwal, hasil, klasemen, top skor, tim |
| **Team Detail** | Profil klub, statistik musim, jadwal, hasil, skuad |
| **Favorites** | Tim/liga/pertandingan favorit (AsyncStorage) + reminder lokal sebelum kick-off |
| **Search** | Cari tim, liga, pertandingan, pemain |
| **Settings** | Info provider data, batasan legal, hapus favorit |

## 2. Cara Menjalankan

```bash
cd bolalive-legal
npm install
npx expo start
```

Lalu scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk emulator
Android / `w` untuk web.

Tanpa konfigurasi apa pun, aplikasi berjalan dengan **mock data realistis** — semua layar
berfungsi penuh.

## 3. Konfigurasi .env (API Key)

Salin `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Isi variabelnya:

```env
FOOTBALL_API_BASE_URL=https://v3.football.api-sports.io
FOOTBALL_API_KEY=API_KEY_ANDA
LEGAL_STREAM_SOURCE_MODE=manual
```

Kemudian **restart** Expo (`npx expo start --clear`). Selama kedua variabel API kosong,
aplikasi otomatis memakai mock data.

File yang terlibat:
- `.env` — tempat Anda menaruh API key (JANGAN di-commit; sudah di-.gitignore).
- `app.config.ts` — meneruskan variabel .env ke aplikasi via `extra`.
- `src/constants/config.ts` — membaca konfigurasi & menentukan mode mock/live.

## 4. Struktur Folder

```
src/
  components/     # UI reusable: MatchCard, StatBar, TeamBadge, LeagueCard,
                  # LegalWatchCard, StandingTable, EventTimeline, LineupView,
                  # EmptyState, LoadingState, NewsCard, Chip, dll.
  screens/        # Home, Matches, MatchDetail, Watch, Leagues, LeagueDetail,
                  # TeamDetail, Favorites, Search, Settings
  navigation/     # RootNavigator (stack), TabNavigator (bottom tabs), types
  services/
    footballApi.ts        # Facade API — satu-satunya pintu data untuk UI
    legalStreamService.ts # Sumber nonton legal + validasi
    mockData.ts           # Mock data lengkap
    apiClient.ts          # Wrapper Axios + normalisasi error
    providers/            # Arsitektur adapter:
      provider.ts             # Interface FootballDataProvider
      mockProvider.ts         # Provider mock (default)
      apiFootballProvider.ts  # Adapter API-Football (aktif jika .env terisi)
      index.ts                # Pemilihan provider
  store/          # useFavoritesStore (Zustand + AsyncStorage persist)
  hooks/          # useAsync (loading/error state)
  types/          # football.ts — semua interface TypeScript
  utils/          # date, format, status, reminders
  constants/      # theme (dark), leagues, config
```

## 5. Batasan Legal Aplikasi

- ✅ Hanya menampilkan tautan menonton dari **platform resmi pemegang hak siar**.
- ✅ Setiap sumber wajib lolos `validateLegalSource()`:
  - `isOfficial === true`
  - domain `officialUrl` **tidak** ada di blacklist (`illegal-stream.example`,
    `mirror-stream.example`, `pirate-football.example` — perluas saat produksi)
  - `accessType` valid (`free` / `free_to_air` / `subscription` / `login_required`)
  - `rightsNote` dan `region` terisi
  - `lastVerifiedAt` valid
  Sumber yang gagal validasi **tidak pernah dirender di UI**.
- ❌ Tidak ada pencarian/scraping situs streaming ilegal, mirror, atau tidak resmi.
- ❌ Tidak ada fitur bypass geo-restriction.
- ❌ Tidak ada fitur download siaran.
- ❌ Tidak ada klaim "gratis semua pertandingan".
- ℹ️ Jika tidak ada sumber legal untuk suatu pertandingan, aplikasi menampilkan pesan
  bahwa link legal belum tersedia dan pengguna tetap dapat mengikuti live score/statistik.
- ⚠️ Nama platform dalam mock data hanyalah **contoh**. Sebelum produksi, verifikasi
  pemegang hak siar resmi di setiap wilayah dan perbarui daftar kurasi.

## 6. Mengganti Mock Data ke API Sungguhan

1. Isi `FOOTBALL_API_BASE_URL` dan `FOOTBALL_API_KEY` di `.env` (lihat bagian 3).
   Provider `apiFootballProvider` (API-Football) otomatis aktif.
2. Endpoint dasar (fixtures per tanggal, live, standings) sudah terpetakan di
   `src/services/providers/apiFootballProvider.ts`. Lengkapi bagian bertanda `TODO`
   (statistik, events, lineups, H2H, detail liga/tim, pencarian) sesuai paket API Anda.
3. Untuk provider lain (Sportmonks, football-data.org): buat file adapter baru yang
   mengimplementasikan interface `FootballDataProvider` (`src/services/providers/provider.ts`),
   lalu daftarkan di `src/services/providers/index.ts`. **UI tidak perlu diubah sama sekali.**
4. Sumber nonton legal dikurasi manual (`LEGAL_STREAM_SOURCE_MODE=manual`) di
   `src/services/mockData.ts` → `MOCK_LEGAL_SOURCES`. Saat backend kurasi Anda siap,
   arahkan `getLegalStreamsByMatch()` di `src/services/legalStreamService.ts` ke endpoint
   tersebut — validasi tetap berjalan otomatis.
5. Berita/highlight: ganti `getNews()` pada provider dengan RSS resmi, API berita
   berlisensi, atau input manual admin. Jangan scraping situs berita tanpa izin.

## 7. Catatan

- Mock data memakai tanggal **relatif terhadap hari ini**, sehingga layar Live/Jadwal selalu
  terisi saat demo.
- Reminder pertandingan memakai notifikasi lokal (`expo-notifications`) dan bersifat
  best-effort — pada Expo Go Android versi baru mungkin perlu development build.
- Dua entri mock sumber siaran sengaja dibuat **tidak valid** (blacklist/non-resmi) untuk
  membuktikan bahwa filter legal bekerja: keduanya tidak pernah muncul di UI.
