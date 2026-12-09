import "server-only";

/**
 * Cache em memória por instância do servidor, para economizar cota da Data
 * API. Consultas idênticas em andamento são compartilhadas.
 */
type Entry = { expiresAt: number; value: unknown };

const MAX_ENTRIES = 200;
const store = new Map<string, Entry>();
const inFlight = new Map<string, Promise<unknown>>();

export async function cached<T>(
  key: string,
  ttlMs: number,
  load: () => Promise<T>,
): Promise<{ value: T; cached: boolean }> {
  const entry = store.get(key);
  if (entry && entry.expiresAt > Date.now()) return { value: entry.value as T, cached: true };

  const pending = inFlight.get(key);
  if (pending) return { value: (await pending) as T, cached: true };

  const promise = load();
  inFlight.set(key, promise);
  try {
    const value = await promise;
    if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value!);
    store.set(key, { value, expiresAt: Date.now() + ttlMs });
    return { value, cached: false };
  } finally {
    inFlight.delete(key);
  }
}
