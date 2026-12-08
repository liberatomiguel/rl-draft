import type { CareerCopy } from "@/content/careerCopy";
import { CAREER_DIFFICULTY } from "@/config/balance";
import type { CareerDifficulty } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { FlameIcon, ShieldIcon, TargetIcon } from "@/components/ui/icons";

const PRESETS = [
  { id: "easy", Icon: ShieldIcon, tone: "text-good" },
  { id: "normal", Icon: TargetIcon, tone: "text-blue-bright" },
  { id: "hard", Icon: FlameIcon, tone: "text-orange-bright" },
] as const;

/**
 * The three career presets as compact tiles (v2.3.0, Miguel: "6 cards grandes,
 * muita informação"). Each tile is the preset's name and its one-line promise;
 * what the pick means (matches, money, help) is in the setup summary beside it
 * (CareerSetupSummary, PresetEffects).
 */
export function DifficultyChoices({ C, label, value, onChange }: {
  C: CareerCopy;
  label: string;
  value: CareerDifficulty;
  onChange: (difficulty: CareerDifficulty) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={label}>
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
              "panel flex min-h-11 min-w-0 flex-col items-start px-3 py-2.5 text-left transition-colors",
              active ? "panel-glow-orange" : "sm:hover:!border-line-strong",
            )}
          >
            <span className="flex w-full min-w-0 items-center gap-2">
              <Icon className={cx("size-5 shrink-0 max-sm:hidden", tone)} />
              <span className="display truncate text-sm font-bold uppercase leading-tight text-ink sm:text-base">{C.wizard.presets[id].label}</span>
            </span>
            <span className="mt-1 block text-xs leading-snug text-sub max-sm:hidden">{C.wizard.presets[id].promise}</span>
            {id === CAREER_DIFFICULTY.defaultPreset ? (
              <Badge tone="blue" className="mt-2 max-sm:hidden">
                {C.wizard.recommended}
              </Badge>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
