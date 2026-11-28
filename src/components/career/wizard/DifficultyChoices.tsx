import type { CareerCopy } from "@/content/careerCopy";
import { CAREER_DIFFICULTY } from "@/config/balance";
import type { CareerDifficulty } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { FlameIcon, ShieldIcon, TargetIcon } from "@/components/ui/icons";
import { PresetEffects } from "./PresetEffects";

const PRESETS = [
  { id: "easy", Icon: ShieldIcon, tone: "text-good" },
  { id: "normal", Icon: TargetIcon, tone: "text-blue-bright" },
  { id: "hard", Icon: FlameIcon, tone: "text-orange-bright" },
] as const;

export function DifficultyChoices({ C, label, value, onChange }: {
  C: CareerCopy;
  label: string;
  value: CareerDifficulty;
  onChange: (difficulty: CareerDifficulty) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label={label}>
      {PRESETS.map(({ id, Icon, tone }) => {
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(id)}
            className={cx(
              "panel flex flex-col p-4 text-left transition-colors",
              active ? "panel-glow-orange" : "hover:!border-line-strong",
            )}
          >
            <span className="flex min-h-6 items-center gap-2">
              <Icon className={cx("size-5 shrink-0", tone)} />
              <span className="display text-base font-bold text-ink">{C.wizard.presets[id].label}</span>
              {id === CAREER_DIFFICULTY.defaultPreset ? <Badge tone="blue" className="ml-auto">{C.wizard.recommended}</Badge> : null}
            </span>
            <span className="mt-2 block text-sm leading-snug text-ink/85">{C.wizard.presets[id].promise}</span>
            <div className="mt-3 w-full border-t border-line pt-1 text-sub">
              <PresetEffects difficulty={id} C={C} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
