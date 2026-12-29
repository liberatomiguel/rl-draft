"use client";

/** Player Career: one page of the rail. Its name on the slab, the switch of a page with two views beside it, and the page itself. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import type { ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { MENTOR_FROM } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { NewDot } from "@/components/ui/NewDot";
import { PageTitle } from "@/components/ui/PageTitle";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { cx } from "@/lib/util";
import { Calendar } from "./compete/Calendar";
import { News } from "./compete/News";
import { Inbox } from "./mail/Inbox";
import { Ranked } from "./compete/Ranked";
import { Rlcs } from "./compete/Rlcs";
import { GarageScreen } from "./garage/GarageScreen";
import { NewsBy } from "./home/Newsroom";
import { HomeArea } from "./HomeArea";
import { InspirationView } from "./Mentor";
import { COMFORT_FROM, type PageDef } from "./pages";
import { Attributes } from "./profile/Attributes";
import { CareerView } from "./profile/Career";
import { ProfileLead } from "./profile/Lead";
import { MechanicsView } from "./profile/Mechanics";
import { InspirationBoard, StyleBoard } from "./profile/Style";
import { TrainingView, TwoWays } from "./profile/Training";
import { useTrain } from "./profile/useTrain";
import { BusinessView } from "./room/BusinessView";
import { HomeView } from "./room/HomeView";
import { PeopleView } from "./room/PeopleView";
import { SetupView } from "./room/SetupView";
import { turn, viewOf } from "./shared";
import { Interest } from "./team/Interest";
import { Offers } from "./team/Offers";
import { Squad } from "./team/Squad";

interface Props {
  C: PlayerCopy;
  s: PlayerSave;
  page: PageDef;
  view: string;
}

function Page({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <PageTitle title={title} right={right} />
      <div className="space-y-4">{children}</div>
    </div>
  );
}

/** The two views of one page, kept in the address. */
function Views<T extends string>({ C, page, items, value }: { C: PlayerCopy; page: PageDef; items: readonly TabItem<T>[]; value: T }) {
  return <Tabs label={C.NAV.page[page.key]} items={items} value={value} onChange={(x) => turn(page.area, x)} />;
}

function Self({ C, s, page, view }: Props) {
  const train = useTrain(C, s);
  const inspires = s.path.ch >= MENTOR_FROM;
  const phone = usePhoneView(["me", "attrs", "style"] as const);
  if (page.key === "training") {
    const v = viewOf(view, ["training", "mechanics"] as const);
    return (
      <Page title={C.NAV.page.training}>
        <TwoWays C={C} s={s} value={v} onChange={(x) => turn(page.area, x)} />
        {v === "training" ? <TrainingView C={C} s={s} train={train} /> : <MechanicsView C={C} s={s} train={train} />}
        {train.stage}
      </Page>
    );
  }
  return (
    <Page title={C.NAV.page.profile} right={inspires ? <div className="max-sm:hidden"><Views C={C} page={page} items={[{ value: "", label: C.SELF.tabs.overview }, { value: "inspiration", label: C.SELF.tabs.inspiration }]} value={view === "inspiration" ? view : ""} /></div> : undefined}>
      {/* A phone has one strip: the parts of the profile, then the inspiration. */}
      <PhoneTabs
        label={C.NAV.page.profile}
        value={view === "inspiration" ? "inspiration" : phone.view}
        onChange={(x) => {
          if (x !== "inspiration") phone.setView(x);
          turn(page.area, x === "inspiration" ? x : "");
        }}
        items={(["me", "attrs", "style", ...(inspires ? (["inspiration"] as const) : [])] as const).map((x) => ({ value: x, label: C.PHONE[x] }))}
      />
      {view === "inspiration" ? (
        <InspirationView C={C} s={s} />
      ) : (
        <>
          <div className={phone.only("me")}><ProfileLead C={C} s={s} train={train} /></div>
          <div className={phone.only("attrs")}><Attributes C={C} s={s} train={train} /></div>
          <div className={cx(phone.only("style"), "grid grid-cols-[minmax(0,1fr)] items-start gap-4", inspires && "xl:grid-cols-[minmax(0,1fr)_21.5rem]")}>
            <StyleBoard C={C} s={s} />
            {inspires ? <InspirationBoard C={C} s={s} /> : null}
          </div>
        </>
      )}
      {train.stage}
    </Page>
  );
}

function Clubs({ C, s, page, view }: Props) {
  // The offers have their own view only while there is one to answer.
  const v = s.offers.length ? viewOf(view, ["offers", "interest"] as const) : "interest";
  return (
    <Page title={C.NAV.page.clubs} right={s.offers.length ? <Views C={C} page={page} items={[{ value: "offers", label: C.TEAM.tabs.offers, mark: <NewDot label={C.TEAM.offers} /> }, { value: "interest", label: C.TEAM.tabs.interest }]} value={v} /> : undefined}>
      {v === "offers" ? <Offers C={C} s={s} /> : <Interest C={C} s={s} />}
    </Page>
  );
}

export function PlayerPage(props: Props) {
  const { C, s, page, view } = props;
  const title = C.NAV.page[page.key];
  switch (page.key) {
    case "home":
      return <HomeArea C={C} s={s} />;
    case "profile":
    case "training":
      return <Self {...props} />;
    case "clubs":
      return <Clubs {...props} />;
    case "house": {
      const v = viewOf(view, ["setup", "home"] as const);
      return (
        <Page title={title} right={s.path.ch < COMFORT_FROM ? undefined : <Views C={C} page={page} items={[{ value: "setup", label: C.LIFE.tabs.setup }, { value: "home", label: C.LIFE.tabs.home }]} value={v} />}>
          {v === "setup" ? <SetupView C={C} s={s} /> : <HomeView C={C} s={s} />}
        </Page>
      );
    }
    default:
      return (
        <Page title={title} right={page.key === "news" ? <NewsBy C={C} /> : undefined}>
          {page.key === "mail" ? (
            <Inbox C={C} s={s} />
          ) : page.key === "news" ? (
            <News C={C} s={s} />
          ) : page.key === "career" ? (
            <CareerView C={C} s={s} />
          ) : page.key === "ranked" ? (
            <Ranked C={C} s={s} view={view} />
          ) : page.key === "calendar" ? (
            <Calendar C={C} s={s} />
          ) : page.key === "rlcs" ? (
            <Rlcs C={C} s={s} view={view} />
          ) : page.key === "team" ? (
            <Squad C={C} s={s} />
          ) : page.key === "people" ? (
            <PeopleView C={C} s={s} />
          ) : page.key === "money" ? (
            <BusinessView C={C} s={s} />
          ) : (
            <GarageScreen C={C} s={s} />
          )}
        </Page>
      );
  }
}
