/**
 * The club's field: its colour as the ground and its mark as one large shape,
 * cut by the right edge. One per screen, on the thing the screen is about.
 */

import type { CSSProperties } from "react";
import { orgLogoSrc } from "@/lib/assets";
import { clubColorOf, crestColorsOnField } from "@/lib/orgColor";
import { logoRefOf } from "@/lib/orgRef";
import { cx } from "@/lib/util";
import { UserCrest } from "@/components/career/UserCrest";
import type { UserOrgIdentity } from "@/components/career/OrgMark";

const MARK_PX = 256;

export function ClubField({
  identity,
  className,
  bare,
  markClassName = "-right-10 -top-10 size-72 sm:-top-16 sm:right-6 sm:size-[26rem]",
  children,
}: {
  identity: UserOrgIdentity;
  className?: string;
  markClassName?: string;
  /** No crest behind it: a team that has none. */
  bare?: boolean;
  children: React.ReactNode;
}) {
  const color = clubColorOf(identity);
  const crest = crestColorsOnField(identity.colors);
  const orgId = logoRefOf(identity);
  const logo = orgId ? orgLogoSrc(orgId, MARK_PX) : null;
  return (
    <div
      className={cx("club-field rounded-2xl", className)}
      data-club-ink={color.tone}
      data-mark={color.mark}
      style={{ "--club": color.field, "--club-ink": color.ink } as CSSProperties}
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- a static-export asset URL from assets.ts
        <img src={logo} alt="" data-kind="logo" className={cx("club-field-mark object-contain", markClassName)} />
      ) : orgId || bare ? null : (
        <span data-kind={crest === identity.colors ? "crest" : "crest-ink"} aria-hidden className={cx("club-field-mark [&>*]:!size-full", markClassName)}>
          <UserCrest crestId={identity.crestId} colors={crest} abbrev="" size="xl" />
        </span>
      )}
      {children}
    </div>
  );
}
