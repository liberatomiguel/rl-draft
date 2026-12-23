import { cx } from "@/lib/util";

/** A few values side by side (the speeds, the views): all in view, the current one picked. */
export function Segments<S extends number | string>({ label, options, value, onChange, text, className }: { label: string; options: readonly S[]; value: S; onChange: (s: S) => void; text: (s: S) => string; className?: string }) {
  return (
    <span role="group" aria-label={label} className={cx("inline-flex rounded-lg bg-white/[0.04] p-0.5", className)}>
      {options.map((s) => (
        <button
          key={s}
          type="button"
          aria-pressed={value === s}
          onClick={() => onChange(s)}
          className={cx("display min-h-10 min-w-10 rounded-md px-2.5 text-sm font-semibold tabular-nums transition-colors sm:min-h-8", value === s ? "bg-picked text-ink" : "text-sub hover:text-ink")}
        >
          {text(s)}
        </button>
      ))}
    </span>
  );
}
