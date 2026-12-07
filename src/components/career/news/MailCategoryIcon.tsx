/**
 * rc4 F3 (R392, DESIGN-DECISIONS #341): the inbox's category marks. One line
 * icon per category in the house style (24 grid, 1.8 stroke), toned by the one
 * map in `mailCategory.ts`. The six glyphs of the old `MailKindIcon` keep their
 * drawing (arrows, document, tag, wallet, unlock, shield); six are new.
 */

import { cx } from "@/lib/util";
import { MAIL_CATEGORY_STYLE, type MailCategory, type MailIconId } from "./mailCategory";

const PATHS: Record<MailIconId, React.ReactNode> = {
  arrows: <path d="M4 9h13l-3-3M20 15H7l3 3" />,
  document: (
    <>
      <path d="M7 3h7l4 4v14H7V3Z" />
      <path d="M14 3v4h4M10.5 12h4M10.5 16h4" />
    </>
  ),
  tag: (
    <>
      <path d="M12 3h5a3 3 0 0 1 3 3v5l-9 9-8-8 9-9Z" />
      <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="7" width="18" height="11" rx="2" />
      <circle cx="12" cy="12.5" r="2.5" />
    </>
  ),
  unlock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M9 11V7a3 3 0 0 1 5.8-1" />
    </>
  ),
  shield: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />,
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5v1.5A2.5 2.5 0 0 0 7.5 10H8M16 6h3v1.5a2.5 2.5 0 0 1-2.5 2.5H16M12 13v4M8.5 20h7M10 17h4" />
    </>
  ),
  flag: <path d="M6 21V4M6 4.5h10.5l-2 3.5 2 3.5H6" />,
  megaphone: (
    <>
      <path d="M4 10v4h3l7 4.5v-13L7 10H4Z" />
      <path d="M17.5 9.5a3.5 3.5 0 0 1 0 5M8 14.5l1 4.5" />
    </>
  ),
  columns: (
    <>
      <path d="M4 9.5 12 4l8 5.5H4Z" />
      <path d="M6.5 10v7M10.5 10v7M13.5 10v7M17.5 10v7M4 20h16" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="5" width="12" height="16" rx="2" />
      <path d="M9.5 5V3.5h5V5M9 11h6M9 15h4" />
    </>
  ),
};

/** The category's mark, in its tone unless the caller sets one. */
export function MailCategoryIcon({ category, className, toned = true }: { category: MailCategory; className?: string; toned?: boolean }) {
  const style = MAIL_CATEGORY_STYLE[category];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx(toned && style.tone, className)}
      aria-hidden
    >
      {PATHS[style.icon]}
    </svg>
  );
}
