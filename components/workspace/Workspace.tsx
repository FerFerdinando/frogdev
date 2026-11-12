"use client";

import { useEffect, useState } from "react";
import type { Framework } from "@/lib/mock-projects";
import { getBundle } from "@/lib/mock-files";
import { useWorkspace } from "@/lib/workspace-store";
import { ActivityBar } from "@/components/shell/ActivityBar";
import { Sidebar } from "@/components/shell/Sidebar";
import { Tabs } from "@/components/shell/Tabs";
import { StatusBar } from "@/components/shell/StatusBar";
import { SettingsModal } from "@/components/shell/SettingsModal";
import { CommandPalette } from "@/components/shell/CommandPalette";
import { EditorPane } from "@/components/workspace/EditorPane";
import { PreviewPane } from "@/components/workspace/PreviewPane";
import { BottomPanel } from "@/components/workspace/BottomPanel";
import { DecorationLayer } from "@/components/theme/DecorationLayer";

function entryFor(framework: Framework) {
  if (framework === "vue") return "src/App.vue";
  if (framework === "svelte") return "src/App.svelte";
  if (framework === "meteor") return "client/main.js";
  return "src/App.tsx";
}

export function Workspace({
  slug,
  name,
  framework,
}: {
  slug: string;
  name: string;
  framework: Framework;
}) {
  const init = useWorkspace((s) => s.init);
  const ready = useWorkspace((s) => s.ready);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const bundle = getBundle(framework, slug);
    init({
      tree: bundle.tree,
      contents: bundle.contents,
      entryPath: entryFor(framework),
      projectName: name,
    });
  }, [framework, slug, name, init]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (meta && event.key === ",") {
        event.preventDefault();
        setSettingsOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-canvas">
      <div className="flex min-h-0 flex-1">
        <ActivityBar onSettings={() => setSettingsOpen(true)} />
        <Sidebar onSettings={() => setSettingsOpen(true)} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Tabs />

          <div className="relative flex min-h-0 flex-1">
            <DecorationLayer className="pointer-events-none absolute inset-0 z-0" />
            {ready ? (
              <EditorPane />
            ) : (
              <div className="flex-1 bg-canvas" aria-hidden />
            )}
            <PreviewPane />
          </div>

          <BottomPanel />
        </div>
      </div>

      <StatusBar />

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <CommandPalette
        key={paletteOpen ? "open" : "closed"}
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenSettings={() => setSettingsOpen(true)}
      />
    </div>
  );
}
