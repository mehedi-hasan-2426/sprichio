export type LevelId = "a1" | "a2" | "b1" | "b2";

export interface LevelOption {
  id: LevelId;
  label: string;
  available: boolean;
}

export const LEVELS: readonly LevelOption[] = [
  { id: "a1", label: "A1", available: false },
  { id: "a2", label: "A2", available: true },
  { id: "b1", label: "B1", available: true },
  { id: "b2", label: "B2", available: false },
];

export const DEFAULT_LEVEL: LevelId = "a2";
export const LEVEL_KEY = "sprungbrett.level";

export function parseLevel(value: unknown): LevelId | null {
  return LEVELS.find((level) => level.available && level.id === value)?.id ?? null;
}

export function storedLevel(storage: () => Pick<Storage, "getItem">): LevelId | null {
  try {
    return parseLevel(storage().getItem(LEVEL_KEY));
  } catch {
    return null;
  }
}

export function rememberLevel(storage: () => Pick<Storage, "setItem">, level: LevelId): void {
  try {
    storage().setItem(LEVEL_KEY, level);
  } catch {
    // Blocked storage only loses the reminder; the URL still carries the level.
  }
}
