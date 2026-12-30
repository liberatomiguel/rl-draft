"use client";

/** Player Career: one page of the rail. Its name on the slab, the switch of a page with two views beside it, and the page itself. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useEffect, type ReactNode } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { pageShown } from "@/engine/player/chat";
import { MENTOR_FROM } from "@/engine/player/programs";
import type { PlayerSave } from "@/engine/player/types";
import { NewDot } from "@/components/ui/NewDot";
import { PageTitle } from "@/components/ui/PageTitle";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Social } from "./social/Social";
import { ContentView } from "./social/Content";
import { Calendar } from "./compete/Calendar";
import { News } from "./compete/News";
import { MessageTabs, Messages } from "./mail/Messages";
import { Ranked } from "./compete/Ranked";
import { Rlcs } from "./compete/Rlcs";
import { GarageScreen } from "./garage/GarageScreen";
import { NewsBy } from "./home/Newsroom";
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
import { HOME_VIEWS, HomeView } from "./room/HomeView";
import { PeopleView } from "./room/PeopleView";
import { SetupView } from "./room/SetupView";
import { turn, viewOf } from "./shared";
import { CLUB_VIEWS, Interest } from "./team/Interest";
import { Offers } from "./team/Offers";
import { Squad } from "./team/Squad";

interface Props {
  C: PlayerCopy;
  s: PlayerSave;
  page: PageDef;
  view: string;
}

/** A phone reads the title on the strip on top, and has the views of the page in its one strip below. */
function Page({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <PageTitle title={title} right={right} className="max-sm:hidden" />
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
  const posts = pageShown(s, "social");
  const v = view === "inspiration" && inspires ? view : view === "social" ? view : "";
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
    <Page title={C.NAV.page.profile} right={posts || inspires ? <Views C={C} page={page} items={[{ value: "", label: C.SELF.tabs.overview }, ...(posts ? [{ value: "social" as const, label: C.SOCIAL.title, mark: s.social?.fresh ? <NewDot label={C.CHAT.fresh} /> : undefined }] : []), ...(inspires ? [{ value: "inspiration" as const, label: C.SELF.tabs.inspiration }] : [])]} value={v} /> : undefined}>
      {/* A phone has one strip: the parts of the profile, then the inspiration. */}
      <PhoneTabs
        label={C.NAV.page.profile}
        value={v || phone.view}
        onChange={(x) => {
          const own = x !== "inspiration" && x !== "social";
          if (own) phone.setView(x);
          turn(page.area, own ? "" : x);
        }}
        items={(["me", "attrs", "style", ...(posts ? (["social"] as const) : []), ...(inspires ? (["inspiration"] as const) : [])] as const).map((x) => ({ value: x, label: C.PHONE[x] }))}
      />
      {v === "social" ? (
        <Social C={C} s={s} />
      ) : v === "inspiration" ? (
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
  const phone = usePhoneView(CLUB_VIEWS);
  return (
    <Page title={C.NAV.page.clubs} right={s.offers.length ? <Views C={C} page={page} items={[{ value: "offers", label: C.TEAM.tabs.offers, mark: <NewDot label={C.TEAM.offers} /> }, { value: "interest", label: C.TEAM.tabs.interest }]} value={v} /> : undefined}>
      <PhoneTabs
        label={C.NAV.page.clubs}
        value={v === "offers" ? "offers" : phone.view}
        onChange={(x) => {
          if (x !== "offers") phone.setView(x);
          turn(page.area, x === "offers" ? x : "interest");
        }}
        items={[...(s.offers.length ? [{ value: "offers" as const, label: C.TEAM.tabs.offers, mark: <NewDot label={C.TEAM.offers} /> }] : []), ...CLUB_VIEWS.map((x) => ({ value: x, label: C.PHONE[x] }))]}
      />
      {v === "offers" ? <Offers C={C} s={s} /> : <Interest C={C} s={s} only={phone.only} />}
    </Page>
  );
}

function House({ C, s, page, view }: Props) {
  const v = viewOf(view, ["setup", "home"] as const);
  const comfort = s.path.ch >= COMFORT_FROM;
  const phone = usePhoneView(HOME_VIEWS);
  return (
    <Page title={C.NAV.page.house} right={comfort ? <Views C={C} page={page} items={[{ value: "setup", label: C.LIFE.tabs.setup }, { value: "home", label: C.LIFE.tabs.home }]} value={v} /> : undefined}>
      {comfort ? (
        <PhoneTabs
          label={C.NAV.page.house}
          value={v === "setup" ? "setup" : phone.view}
          onChange={(x) => {
            if (x !== "setup") phone.setView(x);
            turn(page.area, x === "setup" ? x : "home");
          }}
          items={(["setup", ...HOME_VIEWS] as const).map((x) => ({ value: x, label: C.PHONE[x] }))}
        />
      ) : null}
      {v === "setup" ? <SetupView C={C} s={s} /> : <HomeView C={C} s={s} only={phone.only} />}
    </Page>
  );
}

export function PlayerPage(props: Props) {
  const { C, s, page, view } = props;
  // A page his friend has just opened is new until he sees it.
  const key = page.key === "profile" && view === "social" ? "social" : page.key;
  const fresh = s.guide?.fresh.some((k) => k === key) ?? false;
  useEffect(() => {
    if (fresh) playerActions.seePage(key);
  }, [fresh, key]);
  const title = C.NAV.page[page.key];
  switch (page.key) {
    case "profile":
    case "training":
      return <Self {...props} />;
    case "clubs":
      return <Clubs {...props} />;
    case "house":
      return <House {...props} />;
    default:
      return (
        <Page title={title} right={page.key === "news" ? <NewsBy C={C} /> : page.key === "mail" ? <MessageTabs C={C} s={s} chat={view.startsWith("chat")} /> : undefined}>
          {page.key === "mail" ? (
            <Messages C={C} s={s} view={view} />
          ) : page.key === "content" ? (
            <ContentView C={C} s={s} />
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
