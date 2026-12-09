import { beforeEach, describe, expect, it, vi } from "vitest";
import { favoritesStore, STORAGE_KEY } from "./store";

function stored() {
  return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
}

describe("favoritesStore", () => {
  beforeEach(() => {
    window.localStorage.clear();
    favoritesStore.reset();
  });

  it("starts empty", () => {
    expect(favoritesStore.getSnapshot()).toEqual([]);
  });

  it("adds, persists and removes favorites", () => {
    favoritesStore.add("BRA");
    favoritesStore.add("BRA");
    favoritesStore.add("CAN");

    expect(favoritesStore.getSnapshot().map((f) => f.code)).toEqual(["BRA", "CAN"]);
    expect(stored()).toHaveLength(2);

    favoritesStore.remove("BRA");
    expect(stored().map((f: { code: string }) => f.code)).toEqual(["CAN"]);
  });

  it("returns the same snapshot until something changes", () => {
    const first = favoritesStore.getSnapshot();
    expect(favoritesStore.getSnapshot()).toBe(first);

    favoritesStore.add("BRA");
    expect(favoritesStore.getSnapshot()).not.toBe(first);
  });

  it("migrates favorites saved by the previous version", () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        { cca3: "BRA", name: "Brazil", flag: "x.svg", addedAt: "2025-06-20T10:00:00.000Z" },
        { cca3: "fra", name: "France", flag: "y.svg", addedAt: "not a date" },
      ]),
    );

    expect(favoritesStore.getSnapshot()).toEqual([
      { code: "BRA", addedAt: "2025-06-20T10:00:00.000Z" },
      { code: "FRA", addedAt: "1970-01-01T00:00:00.000Z" },
    ]);
  });

  it("ignores corrupted storage instead of crashing", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not json");
    expect(favoritesStore.getSnapshot()).toEqual([]);

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([null, 42, { code: "TOOLONG" }]));
    favoritesStore.reset();
    expect(favoritesStore.getSnapshot()).toEqual([]);
  });

  it("notifies subscribers and picks up changes from other tabs", () => {
    const listener = vi.fn();
    const unsubscribe = favoritesStore.subscribe(listener);

    favoritesStore.add("BRA");
    expect(listener).toHaveBeenCalledTimes(1);

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ code: "JPN", addedAt: "2026-01-01T00:00:00.000Z" }]),
    );
    window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));

    expect(listener).toHaveBeenCalledTimes(2);
    expect(favoritesStore.getSnapshot().map((f) => f.code)).toEqual(["JPN"]);
    unsubscribe();
  });

  it("restores a removed favorite with its original date", () => {
    favoritesStore.add("BRA");
    const [favorite] = favoritesStore.getSnapshot();

    favoritesStore.remove("BRA");
    favoritesStore.restore(favorite);

    expect(favoritesStore.getSnapshot()).toEqual([favorite]);
  });
});
