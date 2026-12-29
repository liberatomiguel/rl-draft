import { AppLink } from "@/components/ui/AppLink";
import { ChevronRightIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";

/**
 * The head of a board. With `href` the whole line opens the screen the board
 * is about, and its chevron says so; `right` holds one figure or control.
 */
export function BoardHead({ title, href, right, className, tight = false }: { title: string; href?: string; right?: React.ReactNode; className?: string; /** A phone's row of 44 px with nothing under its hairline. */ tight?: boolean }) {
  if (!href) {
    return (
      <div className={cx("card-head", className)}>
        <h2 className="card-title">{title}</h2>
        {right}
      </div>
    );
  }
  return (
    <AppLink href={href} className={cx("card-head group w-full", tight && "max-sm:!mb-2 max-sm:!mt-[-0.5rem] max-sm:!pb-0", className)}>
      <h2 className="card-title flex items-center gap-1.5">
        {title}
        <ChevronRightIcon className="size-4 text-faint transition-colors group-hover:text-ink" />
      </h2>
      {right}
    </AppLink>
  );
}
