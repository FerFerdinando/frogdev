"use client";

import { useEffect, useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { markdown } from "@codemirror/lang-markdown";
import { ChevronRight, FileCode2 } from "lucide-react";
import { languageFor, useWorkspace } from "@/lib/workspace-store";
import { everforestEditor, everforestHighlighting } from "@/lib/editor-theme";
import { useApp } from "@/lib/store";
import { FroggyBubble } from "@/components/mascot/FroggyBubble";

function crumbs(path: string) {
  const parts = path.split("/");
  return parts.map((part, index) => ({ part, key: parts.slice(0, index + 1).join("/") }));
}

export function EditorPane() {
  const activePath = useWorkspace((s) => s.activePath);
  const content = useWorkspace((s) => s.contents[s.activePath] ?? "");
  const setContent = useWorkspace((s) => s.setContent);
  const save = useWorkspace((s) => s.save);
  const dirty = useWorkspace((s) => s.dirty);
  const setCursor = useWorkspace((s) => s.setCursor);
  const toast = useApp((s) => s.toast);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        if (save(activePath)) {
          toast({ title: "Tersimpan", description: `${activePath.split("/").pop()} · baru saja`, tone: "success" });
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePath, save, toast]);

  const extensions = useMemo(() => {
    const kind = languageFor(activePath);
    if (kind === "css") return [css()];
    if (kind === "html") return [html()];
    if (kind === "markdown") return [markdown()];
    return [javascript({ jsx: true, typescript: true })];
  }, [activePath]);

  if (!activePath) {
    return (
      <div className="grid flex-1 place-items-center bg-canvas">
        <p className="font-mono text-[11.5px] text-ink-faint">Pilih berkas untuk mulai</p>
      </div>
    );
  }

  const pathParts = crumbs(activePath);

  return (
    <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-canvas">
      <div className="z-10 flex h-7 shrink-0 items-center gap-0.5 border-b border-line bg-canvas/70 px-2 backdrop-blur-sm">
        {pathParts.map((crumb, index) => (
          <span key={crumb.key} className="flex items-center gap-0.5">
            {index > 0 && <ChevronRight className="size-3 text-ink-faint" strokeWidth={2} />}
            <span
              className={
                index === pathParts.length - 1
                  ? "font-mono text-[10.5px] text-ink-dim"
                  : "font-mono text-[10.5px] text-ink-faint"
              }
            >
              {crumb.part}
            </span>
          </span>
        ))}

        {dirty[activePath] && (
          <span className="ml-2 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-warn">
            <span className="size-1.5 rounded-full bg-warn" />
            belum disimpan
          </span>
        )}

        <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-ink-faint">
          <FileCode2 className="size-3" strokeWidth={1.75} />
          {languageFor(activePath)}
        </span>
      </div>

      <div className="relative z-10 min-h-0 flex-1">
        <CodeMirror
          value={content}
          height="100%"
          theme={[everforestEditor, everforestHighlighting]}
          extensions={extensions}
          onChange={(value) => setContent(activePath, value)}
          onUpdate={(viewUpdate) => {
            const head = viewUpdate.state.selection.main.head;
            const line = viewUpdate.state.doc.lineAt(head);
            setCursor(line.number, head - line.from + 1);
          }}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            highlightActiveLineGutter: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: false,
            highlightSelectionMatches: true,
            searchKeymap: true,
          }}
        />
      </div>

      <FroggyBubble />
    </div>
  );
}
