import { LEVELS } from "../lib/levels.ts";
import type { LevelId } from "../lib/levels.ts";

export function LevelSwitch({ value, onChange }: { value: LevelId; onChange: (level: LevelId) => void }) {
  return (
    <fieldset className="level-switch" data-level={value}>
      <legend className="sr-only">Level</legend>
      <div className="level-track">
        <span className="level-thumb" aria-hidden="true" />
        {LEVELS.map((level) => (
          <label key={level.id} className="level-option">
            <input id={`level-${level.id}`} type="radio" name="level" value={level.id} checked={level.id === value} disabled={!level.available} onChange={() => onChange(level.id)} />
            <span className="level-name">{level.label}</span>
            {level.available ? null : <span className="level-soon">soon</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
