import { create } from "zustand";

/** The chat in the corner (PC152): open on somebody, or shut. Only for this visit. */
export const useChatDock = create<{ at: string | null; open: (id: string) => void; close: () => void; /** The last line that has peeked out. */ told: number | null; tell: (no: number) => void }>((set) => ({
  at: null,
  open: (at) => set({ at }),
  close: () => set({ at: null }),
  told: null,
  tell: (told) => set({ told }),
}));
