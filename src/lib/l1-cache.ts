interface CacheEntry<T> {
  value: T;
  expiresAt: number;
  tags: readonly string[];
}

const globalForL1Cache = globalThis as unknown as {
  __gtL1Cache?: Map<string, CacheEntry<unknown>>;
  __gtL1InFlight?: Map<string, Promise<unknown>>;
};

const cacheStore =
  globalForL1Cache.__gtL1Cache ??
  (globalForL1Cache.__gtL1Cache = new Map<string, CacheEntry<unknown>>());

const inFlightStore =
  globalForL1Cache.__gtL1InFlight ??
  (globalForL1Cache.__gtL1InFlight = new Map<string, Promise<unknown>>());

export async function cachedL1<T>(
  key: string,
  tags: readonly string[],
  ttlMs: number,
  loader: () => Promise<T>
): Promise<T> {
  const now = Date.now();
  const hit = cacheStore.get(key);
  if (hit && hit.expiresAt > now) {
    return hit.value as T;
  }
  if (hit) {
    cacheStore.delete(key);
  }

  const pending = inFlightStore.get(key);
  if (pending) {
    return pending as Promise<T>;
  }

  const promise = loader()
    .then((value) => {
      cacheStore.set(key, {
        value,
        expiresAt: Date.now() + ttlMs,
        tags,
      });
      return value;
    })
    .finally(() => {
      inFlightStore.delete(key);
    });

  inFlightStore.set(key, promise);
  return promise;
}

export function invalidateL1Tags(...tags: string[]): void {
  if (tags.length === 0) return;
  const tagSet = new Set(tags);
  for (const [key, entry] of cacheStore.entries()) {
    if (entry.tags.some((t) => tagSet.has(t))) {
      cacheStore.delete(key);
    }
  }
}
