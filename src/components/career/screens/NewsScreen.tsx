"use client";

/**
 * Inbox: mail, the newsroom, the season's transfers and the fans, one view at
 * a time. The view lives in the URL's hash (`#news`, `#transfers`, `#fans`);
 * any other hash is the id of a story or a message, which opens
 * (`/career/news#<id>`).
 */

import { useCallback, useSyncExternalStore } from "react";
import { FEATURES } from "@/config/balance";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";
import { useCareerSave } from "@/components/career/careerUi";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { FanFeedView } from "@/components/career/feed/FanFeedView";
import { MailDesk } from "@/components/career/news/MailDesk";
import { NewsFeed } from "@/components/career/news/NewsFeed";
import { TransferWirePanel } from "@/components/career/news/TransferWire";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { Tabs } from "@/components/ui/Tabs";

type View = "mail" | "news" | "transfers" | "fans";
const VIEWS: View[] = ["mail", "news", "transfers", ...(FEATURES.fanFeed ? (["fans"] as const) : [])];

const HASH_EVENT = "rd:desk-hash";
const HASH_EVENTS = ["hashchange", "popstate", HASH_EVENT];

function subscribe(onChange: () => void) {
  for (const e of HASH_EVENTS) window.addEventListener(e, onChange);
  return () => {
    for (const e of HASH_EVENTS) window.removeEventListener(e, onChange);
  };
}

/** The hash without its "#", kept in step with links to this same page. */
function useHash(): [string, (next: string) => void] {
  const hash = useSyncExternalStore(subscribe, () => decodeURIComponent(window.location.hash.slice(1)), () => "");
  const set = useCallback((next: string) => {
    const url = new URL(window.location.href);
    url.hash = next ? encodeURIComponent(next) : "";
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(HASH_EVENT));
  }, []);
  return [hash, set];
}

export function NewsScreen() {
  const C = useActiveCareerCopy();
  const mounted = useMounted();
  const save = useCareerSave();
  const lang = useSettings((s) => s.lang);
  const [hash, setHash] = useHash();

  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-40 animate-pulse rounded-lg bg-white/5" />
        <div className="mb-4 h-9 w-96 max-w-full animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="h-[42rem] animate-pulse rounded-2xl bg-white/5 lg:col-span-2" />
          <div className="h-80 animate-pulse rounded-2xl bg-white/5 max-lg:hidden lg:col-span-3" />
        </div>
      </div>
    );
  }

  const story = hash && save.news.some((n) => n.id === hash) ? hash : null;
  const view: View = (VIEWS as string[]).includes(hash) ? (hash as View) : story ? "news" : "mail";
  const unread = save.mail.filter((m) => !m.read).length;
  const label: Record<View, string> = { mail: C.mail.tab, news: C.news.feed.name, transfers: C.mail.transfersTab, fans: C.feed.ui.tab };
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <CareerPageTitle className="!mb-2 sm:!mb-4" />
      <Tabs
        label={C.mail.title}
        value={view}
        onChange={(v) => setHash(v === "mail" ? "" : v)}
        items={VIEWS.map((v) => ({ value: v, label: label[v], count: v === "mail" ? unread : undefined }))}
        className="mb-4 max-sm:-mx-3 max-sm:!max-w-[100vw] max-sm:px-3"
      />
      {view === "mail" ? <MailDesk save={save} C={C} openId={hash && hash !== "mail" ? hash : null} onOpen={(id) => setHash(id ?? "")} /> : null}
      {view === "news" ? <NewsFeed save={save} C={C} lang={lang} openId={story} onOpen={(id) => setHash(id ?? "news")} onTransfers={() => setHash("transfers")} /> : null}
      {view === "transfers" ? <TransferWirePanel save={save} C={C} /> : null}
      {view === "fans" ? <FanFeedView save={save} C={C} lang={lang} /> : null}
    </div>
  );
}
