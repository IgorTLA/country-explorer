/**
 * Favoritos guardados no localStorage, expostos como uma "external store"
 * para `useSyncExternalStore`: sem Context, sem efeitos, e sincronizados
 * entre abas pelo evento `storage`.
 */

export type Favorite = {
  /** Código alfa-3 do país. */
  code: string;
  /** Data em ISO 8601 de quando foi favoritado. */
  addedAt: string;
};

/** Mesma chave da versão anterior do app, para não perder favoritos já salvos. */
export const STORAGE_KEY = "favorites";

const EMPTY: readonly Favorite[] = Object.freeze([]);
const CODE_PATTERN = /^[A-Z]{3}$/;

const listeners = new Set<() => void>();
let snapshot: readonly Favorite[] | null = null;

/** Aceita o formato atual ({ code }) e o legado ({ cca3, name, flag }); ignora lixo. */
function normalize(value: unknown): Favorite[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const favorites: Favorite[] = [];

  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const rawCode = record.code ?? record.cca3;
    if (typeof rawCode !== "string") continue;

    const code = rawCode.toUpperCase();
    if (!CODE_PATTERN.test(code) || seen.has(code)) continue;

    const date = typeof record.addedAt === "string" ? new Date(record.addedAt) : null;
    const addedAt =
      date && !Number.isNaN(date.getTime()) ? date.toISOString() : new Date(0).toISOString();

    seen.add(code);
    favorites.push({ code, addedAt });
  }
  return favorites;
}

function read(): readonly Favorite[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalize(JSON.parse(raw)) : EMPTY;
  } catch {
    // JSON corrompido ou storage bloqueado: segue sem favoritos em vez de quebrar o app.
    return EMPTY;
  }
}

function write(favorites: readonly Favorite[]) {
  snapshot = favorites;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // Storage cheio ou bloqueado (modo privado): mantém só em memória.
  }
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  snapshot = read();
  listeners.forEach((listener) => listener());
}

export const favoritesStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    if (listeners.size === 1) window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
    };
  },

  getSnapshot(): readonly Favorite[] {
    snapshot ??= read();
    return snapshot;
  },

  /** No servidor e na hidratação não há favoritos; o cliente atualiza logo em seguida. */
  getServerSnapshot(): readonly Favorite[] {
    return EMPTY;
  },

  has(code: string) {
    return this.getSnapshot().some((favorite) => favorite.code === code);
  },

  add(code: string) {
    if (this.has(code)) return;
    write([...this.getSnapshot(), { code, addedAt: new Date().toISOString() }]);
  },

  remove(code: string) {
    write(this.getSnapshot().filter((favorite) => favorite.code !== code));
  },

  /** Recoloca um favorito removido (desfazer), preservando a data original. */
  restore(favorite: Favorite) {
    if (this.has(favorite.code)) return;
    write([...this.getSnapshot(), favorite]);
  },

  /** Só para testes: esquece o snapshot em memória. */
  reset() {
    snapshot = null;
  },
};
