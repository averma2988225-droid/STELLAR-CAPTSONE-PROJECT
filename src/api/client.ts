import axios, { AxiosError } from "axios";

export const api = axios.create({
  baseURL: "https://ll.thespacedevs.com/2.2.0",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

// Request interceptor — add timestamp + log in dev
api.interceptors.request.use((config) => {
  (config as unknown as { metadata: { start: number } }).metadata = { start: Date.now() };
  return config;
});

export interface NormalizedApiError {
  message: string;
  status?: number;
  isRateLimit: boolean;
  isNetwork: boolean;
  retryAfterMs?: number;
}

type RetryableConfig = {
  __retryCount?: number;
  method?: string;
};

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

// Response interceptor — normalize errors
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ detail?: string }>) => {
    const status = error.response?.status;
    const retryAfterRaw = error.response?.headers?.["retry-after"];
    const retryAfterSec = retryAfterRaw ? Number(retryAfterRaw) : NaN;
    const retryAfterMs = Number.isFinite(retryAfterSec) && retryAfterSec > 0 ? retryAfterSec * 1000 : undefined;

    // Retry transient provider throttling once for idempotent GET requests.
    if (status === 429 && error.config) {
      const cfg = error.config as typeof error.config & RetryableConfig;
      const method = (cfg.method || "get").toLowerCase();
      const retries = cfg.__retryCount ?? 0;
      if (method === "get" && retries < 1) {
        cfg.__retryCount = retries + 1;
        await sleep(Math.max(1200, retryAfterMs ?? 0));
        return api.request(cfg);
      }
    }

    const normalized: NormalizedApiError = {
      message:
        error.response?.data?.detail ||
        error.message ||
        "An unexpected error occurred while contacting Launch Library.",
      status,
      isRateLimit: status === 429,
      isNetwork: !error.response,
      retryAfterMs,
    };
    if (normalized.isRateLimit) {
      normalized.message = "Telemetry provider is throttling requests. Auto-retrying shortly.";
    }
    return Promise.reject(normalized);
  }
);

export const endpoints = {
  upcoming: (limit = 12, offset = 0, search = "") =>
    `/launch/upcoming/?limit=${limit}&offset=${offset}${search ? `&search=${encodeURIComponent(search)}` : ""}`,
  previous: (limit = 12, offset = 0, search = "") =>
    `/launch/previous/?limit=${limit}&offset=${offset}${search ? `&search=${encodeURIComponent(search)}` : ""}`,
  launchDetail: (id: string) => `/launch/${id}/`,
  agencies: (limit = 30, offset = 0) => `/agencies/?limit=${limit}&offset=${offset}&featured=true`,
  astronauts: (limit = 20, offset = 0) => `/astronaut/?limit=${limit}&offset=${offset}`,
};