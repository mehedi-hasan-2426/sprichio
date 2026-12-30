export type LevelId = "a1" | "a2" | "b1" | "b2";

export interface LevelOption {
  id: LevelId;
  label: string;
  available: boolean;
  tagline: string;
}

export const LEVELS: readonly LevelOption[] = [
  { id: "a1", label: "A1", available: false, tagline: "" },
  { id: "a2", label: "A2", available: true, tagline: "everyday German at your own pace." },
  { id: "b1", label: "B1", available: true, tagline: "independent German for work, media and everyday life." },
  { id: "b2", label: "B2", available: false, tagline: "" },
];

export const DEFAULT_LEVEL: LevelId = "a2";
export const LEVEL_COOKIE = "sprungbrett.level";

export function parseLevel(value: unknown): LevelId | null {
  return LEVELS.find((level) => level.available && level.id === value)?.id ?? null;
}

export const levelInfo = (level: LevelId) => LEVELS.find((option) => option.id === level);
export const levelPath = (level: LevelId) => (level === "a2" ? "/woche" : `/stufe/${level}`);
export const levelCookie = (level: LevelId) => `${LEVEL_COOKIE}=${level}; Path=/; Max-Age=31536000; SameSite=Lax`;
