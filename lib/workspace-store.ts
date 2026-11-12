"use client";

import { create } from "zustand";
import type { FileNode } from "@/lib/mock-files";

export type SidebarView = "explorer" | "search" | "frogstare" | "theme" | "settings";
export type PanelView = "pond" | "problems" | "console";
export type Device = "mobile" | "tablet" | "desktop";

type InitPayload = {
  tree: FileNode[];
  contents: Record<string, string>;
  entryPath: string;
  projectName: string;
};

type WorkspaceState = {
  ready: boolean;
  projectName: string;
  tree: FileNode[];
  contents: Record<string, string>;
  openTabs: string[];
  activePath: string;
  dirty: Record<string, boolean>;
  sidebar: SidebarView;
  panel: PanelView;
  panelOpen: boolean;
  device: Device;
  previewKey: number;

  cursor: { line: number; col: number };
  setCursor: (line: number, col: number) => void;

  init: (payload: InitPayload) => void;
  openFile: (path: string) => void;
  closeTab: (path: string) => void;
  setActive: (path: string) => void;
  setContent: (path: string, value: string) => void;
  save: (path: string) => boolean;
  setSidebar: (view: SidebarView) => void;
  setPanel: (view: PanelView) => void;
  togglePanel: () => void;
  setDevice: (device: Device) => void;
  refreshPreview: () => void;
};

export const useWorkspace = create<WorkspaceState>()((set, get) => ({
  ready: false,
  projectName: "",
  tree: [],
  contents: {},
  openTabs: [],
  activePath: "",
  dirty: {},
  sidebar: "explorer",
  panel: "pond",
  panelOpen: true,
  device: "desktop",
  previewKey: 0,

  cursor: { line: 1, col: 1 },
  setCursor: (line, col) => set({ cursor: { line, col } }),

  init: ({ tree, contents, entryPath, projectName }) =>
    set({
      ready: true,
      projectName,
      tree,
      contents,
      openTabs: [entryPath, "src/styles/theme.css"],
      activePath: entryPath,
      dirty: {},
    }),

  openFile: (path) =>
    set((state) => ({
      openTabs: state.openTabs.includes(path) ? state.openTabs : [...state.openTabs, path],
      activePath: path,
    })),

  closeTab: (path) =>
    set((state) => {
      const openTabs = state.openTabs.filter((tab) => tab !== path);
      const activePath =
        state.activePath === path ? (openTabs[openTabs.length - 1] ?? "") : state.activePath;
      return { openTabs, activePath };
    }),

  setActive: (path) => set({ activePath: path }),

  setContent: (path, value) =>
    set((state) => ({
      contents: { ...state.contents, [path]: value },
      dirty: { ...state.dirty, [path]: true },
    })),

  save: (path) => {
    if (!get().dirty[path]) return false;
    set((state) => ({ dirty: { ...state.dirty, [path]: false } }));
    return true;
  },

  setSidebar: (sidebar) =>
    set((state) => ({
      sidebar,
      panelOpen: sidebar === "frogstare" ? true : state.panelOpen,
    })),

  setPanel: (panel) => set({ panel, panelOpen: true }),
  togglePanel: () => set((state) => ({ panelOpen: !state.panelOpen })),
  setDevice: (device) => set({ device }),
  refreshPreview: () => set((state) => ({ previewKey: state.previewKey + 1 })),
}));

export function languageFor(path: string) {
  if (path.endsWith(".css")) return "css";
  if (path.endsWith(".html") || path.endsWith(".vue") || path.endsWith(".svelte")) return "html";
  if (path.endsWith(".md")) return "markdown";
  if (path.endsWith(".json")) return "json";
  if (path.endsWith(".js")) return "javascript";
  return "typescript";
}
