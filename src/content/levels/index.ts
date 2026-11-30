import type { LevelSpec } from "./build.ts";
import { B1 } from "./b1/index.ts";

export const LEVEL_CONTENT: Record<string, LevelSpec> = { b1: B1 };
