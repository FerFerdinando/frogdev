"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_THEME, type ThemeId } from "@/lib/themes";

export type ToastTone = "default" | "success" | "warn" | "danger";

export type Toast = {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
};

export type DecorationId = "fireflies" | "lily" | "rain";

export type Decorations = Record<DecorationId, boolean> & { intensity: number };

export type AudioState = {
  stationId: string;
  started: boolean;
  playing: boolean;
  volume: number;
};

type AppState = {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  cycleTheme: () => void;

  decorations: Decorations;
  toggleDecoration: (id: DecorationId) => void;
  setIntensity: (value: number) => void;

  audio: AudioState;
  setAudio: (patch: Partial<AudioState>) => void;

  toasts: Toast[];
  toast: (input: Omit<Toast, "id" | "tone"> & { tone?: ToastTone }) => void;
  dismissToast: (id: string) => void;
};

let toastSeq = 0;

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      theme: DEFAULT_THEME,
      setTheme: (theme) => set({ theme }),
      cycleTheme: () => {
        const order: ThemeId[] = [
          "everforest-dark",
          "everforest-light",
          "lotus-pond",
          "midnight-rain",
        ];
        const index = order.indexOf(get().theme);
        set({ theme: order[(index + 1) % order.length] });
      },

      decorations: { fireflies: true, lily: true, rain: false, intensity: 60 },
      toggleDecoration: (id) =>
        set((state) => ({
          decorations: { ...state.decorations, [id]: !state.decorations[id] },
        })),
      setIntensity: (value) =>
        set((state) => ({
          decorations: { ...state.decorations, intensity: value },
        })),

      audio: { stationId: "jfKfPfyJRdk", started: false, playing: false, volume: 55 },
      setAudio: (patch) => set((state) => ({ audio: { ...state.audio, ...patch } })),

      toasts: [],
      toast: ({ title, description, tone = "default" }) => {
        toastSeq += 1;
        const id = `t${toastSeq}-${Date.now()}`;
        set((state) => ({ toasts: [...state.toasts, { id, title, description, tone }] }));
        if (typeof window !== "undefined") {
          window.setTimeout(() => get().dismissToast(id), 4200);
        }
      },
      dismissToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: "frogdev",
      version: 1,
      skipHydration: true,
      partialize: (state) => ({ theme: state.theme, decorations: state.decorations }),
    },
  ),
);
