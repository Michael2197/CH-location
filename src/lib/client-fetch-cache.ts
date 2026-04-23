"use client";

const inFlightRequests = new Map<string, Promise<unknown>>();

type FetchJsonCacheOptions = {
  cacheKey?: string;
  ttlMs?: number;
};

type CachedValue<T> = {
  expiresAt: number;
  value: T;
};

function readCache<T>(cacheKey: string) {
  if (typeof window === "undefined") return null;

  const rawValue = window.sessionStorage.getItem(cacheKey);
  if (!rawValue) return null;

  try {
    const parsed = JSON.parse(rawValue) as CachedValue<T>;

    if (parsed.expiresAt <= Date.now()) {
      window.sessionStorage.removeItem(cacheKey);
      return null;
    }

    return parsed.value;
  } catch {
    window.sessionStorage.removeItem(cacheKey);
    return null;
  }
}

function writeCache<T>(cacheKey: string, value: T, ttlMs: number) {
  if (typeof window === "undefined") return;

  const payload: CachedValue<T> = {
    expiresAt: Date.now() + ttlMs,
    value,
  };

  try {
    window.sessionStorage.setItem(cacheKey, JSON.stringify(payload));
  } catch {}
}

export async function fetchJsonWithSessionCache<T>(
  url: string,
  options: FetchJsonCacheOptions = {},
): Promise<T> {
  const cacheKey = options.cacheKey ?? url;
  const ttlMs = options.ttlMs ?? 5 * 60 * 1000;
  const cachedValue = readCache<T>(cacheKey);

  if (cachedValue) {
    return cachedValue;
  }

  const existingRequest = inFlightRequests.get(cacheKey);
  if (existingRequest) {
    return existingRequest as Promise<T>;
  }

  const request = fetch(url, {
    headers: {
      Accept: "application/json",
    },
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }

      const payload = (await response.json()) as T;
      writeCache(cacheKey, payload, ttlMs);
      return payload;
    })
    .finally(() => {
      inFlightRequests.delete(cacheKey);
    });

  inFlightRequests.set(cacheKey, request);
  return request;
}
