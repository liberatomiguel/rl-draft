import type { CareerCopy } from "@/content/careerCopy";
import type { CareerDifficulty } from "@/engine/career/types";
import { FlameIcon, ShieldIcon, TargetIcon } from "@/components/ui/icons";
import { PresetEffects } from "./PresetEffects";
import { ChoiceTile } from "./SetupFrame";

const PRESETS = [
  { id: "easy", Icon: ShieldIcon },
  { id: "normal", Icon: TargetIcon },
  { id: "hard", Icon: FlameIcon },
] as const;

/** The three career presets, and under them what the picked one means (matches, money, help). */
export function DifficultyChoices({ C, label, value, onChange }: {
  C: CareerCopy;
  label: string;
  value: CareerDifficulty;
  onChange: (difficulty: CareerDifficulty) => void;
}) {
  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:gap-3" role="radiogroup" aria-label={label}>
        {PRESETS.map(({ id, Icon }) => (
          <ChoiceTile key={id} active={value === id} onPick={() => onChange(id)} className="flex items-center gap-2.5 max-sm:justify-center max-sm:px-2">
            <Icon className="size-6 shrink-0 text-ink max-sm:hidden" />
            <span className="display text-lg font-bold leading-tight text-ink sm:text-xl">{C.wizard.presets[id].label}</span>
          </ChoiceTile>
        ))}
      </div>
      <PresetEffects difficulty={value} C={C} />
    </>
  );
}
