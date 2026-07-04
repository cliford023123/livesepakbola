import axios, { AxiosError, type AxiosInstance } from 'axios';

/** Error ternormalisasi dari lapisan API. */
export class ApiError extends Error {
  readonly status: number | undefined;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Pabrik klien HTTP untuk provider data bola.
 * Header autentikasi mengikuti gaya API-Football (x-apisports-key);
 * sesuaikan bila memakai provider lain (mis. football-data.org memakai X-Auth-Token).
 */
export function createApiClient(baseUrl: string, apiKey: string): AxiosInstance {
  const client = axios.create({
    baseURL: baseUrl,
    timeout: 15000,
    headers: {
      'x-apisports-key': apiKey,
    },
  });

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response) {
        return Promise.reject(
          new ApiError(
            `Permintaan API gagal (${error.response.status}). Periksa API key dan kuota Anda.`,
            error.response.status,
          ),
        );
      }
      if (error.request) {
        return Promise.reject(new ApiError('Tidak dapat terhubung ke server. Periksa koneksi internet.'));
      }
      return Promise.reject(new ApiError(error.message));
    },
  );

  return client;
}
