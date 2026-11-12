import { EditorView } from "@codemirror/view";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags as t } from "@lezer/highlight";

const mono = "var(--font-jetbrains), ui-monospace, SFMono-Regular, monospace";

export const everforestEditor = EditorView.theme({
  "&": {
    backgroundColor: "transparent",
    color: "var(--fg)",
    height: "100%",
    fontSize: "12.5px",
  },
  ".cm-scroller": {
    fontFamily: mono,
    lineHeight: "1.75",
  },
  ".cm-content": {
    padding: "10px 0 40vh",
    caretColor: "var(--aqua)",
  },
  ".cm-line": {
    padding: "0 14px",
  },
  ".cm-gutters": {
    backgroundColor: "transparent",
    color: "var(--fg-faint)",
    border: "none",
    fontFamily: mono,
    fontSize: "11px",
    paddingLeft: "6px",
  },
  ".cm-activeLine": {
    backgroundColor: "color-mix(in oklab, var(--fg) 4%, transparent)",
  },
  ".cm-activeLineGutter": {
    backgroundColor: "transparent",
    color: "var(--fg-muted)",
  },
  ".cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection": {
    backgroundColor: "color-mix(in oklab, var(--aqua) 22%, transparent) !important",
  },
  ".cm-cursor, .cm-dropCursor": {
    borderLeftColor: "var(--aqua)",
    borderLeftWidth: "2px",
  },
  "&.cm-focused": { outline: "none" },
  ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
    backgroundColor: "color-mix(in oklab, var(--aqua) 18%, transparent)",
    outline: "1px solid color-mix(in oklab, var(--aqua) 35%, transparent)",
  },
  ".cm-foldPlaceholder": {
    backgroundColor: "var(--bg2)",
    border: "1px solid var(--line)",
    color: "var(--fg-muted)",
  },
  ".cm-tooltip": {
    backgroundColor: "var(--bg1)",
    border: "1px solid var(--line-strong)",
    borderRadius: "4px",
    color: "var(--fg)",
  },
  ".cm-panels": {
    backgroundColor: "var(--bg1)",
    color: "var(--fg)",
  },
});

export const everforestHighlighting = syntaxHighlighting(
  HighlightStyle.define([
    { tag: t.keyword, color: "var(--purple)" },
    { tag: [t.controlKeyword, t.moduleKeyword], color: "var(--purple)" },
    { tag: [t.string, t.special(t.string)], color: "var(--green)" },
    { tag: [t.number, t.bool, t.null], color: "var(--orange)" },
    { tag: [t.comment, t.lineComment, t.blockComment], color: "var(--fg-faint)", fontStyle: "italic" },
    { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "var(--blue)" },
    { tag: [t.className, t.typeName], color: "var(--yellow)" },
    { tag: [t.tagName], color: "var(--aqua)" },
    { tag: [t.attributeName], color: "var(--yellow)" },
    { tag: [t.propertyName], color: "var(--fg)" },
    { tag: [t.operator, t.punctuation], color: "var(--fg-muted)" },
    { tag: [t.variableName], color: "var(--fg)" },
    { tag: [t.definition(t.variableName)], color: "var(--fg)" },
    { tag: [t.heading], color: "var(--blue)", fontWeight: "600" },
    { tag: [t.strong], fontWeight: "600" },
    { tag: [t.emphasis], fontStyle: "italic" },
    { tag: [t.link], color: "var(--aqua)" },
  ]),
);
