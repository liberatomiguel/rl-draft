"use client";

/** Player Career: what people write to him (PC142): the letters and the chats, two halves of one page. */

import type { PlayerCopy } from "@/content/playerCopy";
import { unreadChats } from "@/engine/player/chat";
import { waitingMail } from "@/engine/player/mail";
import type { PlayerSave } from "@/engine/player/types";
import { Count } from "@/components/ui/Count";
import { Tabs } from "@/components/ui/Tabs";
import { Chats } from "../chat/Chats";
import { turn } from "../shared";
import { Inbox } from "./Inbox";

export function MessageTabs({ C, s, chat, full }: { C: PlayerCopy; s: PlayerSave; chat: boolean; full?: boolean }) {
  const mail = waitingMail(s);
  const chats = unreadChats(s);
  return (
    <Tabs
      full={full}
      label={C.NAV.page.mail}
      value={chat ? "chat" : "mail"}
      onChange={(v) => turn("home", v)}
      items={[
        { value: "mail", label: C.MAIL.title, mark: mail ? <Count n={mail} label={C.MAIL.unread(mail)} /> : undefined },
        { value: "chat", label: C.CHAT.title, mark: chats ? <Count n={chats} label={C.CHAT.unread(chats)} /> : undefined },
      ]}
    />
  );
}

export function Messages({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const chat = view.startsWith("chat");
  return (
    <>
      <div className="sm:hidden">
        <MessageTabs C={C} s={s} chat={chat} full />
      </div>
      {chat ? <Chats C={C} s={s} at={view.slice(5)} /> : <Inbox C={C} s={s} />}
    </>
  );
}
