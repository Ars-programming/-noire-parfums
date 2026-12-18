"use client";

import { create } from "zustand";

type Panel = "cart" | "menu" | "search" | null;

interface UIState {
  panel: Panel;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
}

/** Only one overlay panel can be open at a time. */
export const useUI = create<UIState>()((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
}));
