"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";

/** Keeps <html data-theme> in sync with the store and mirrors the OS motion
 *  preference onto <html data-motion>. */
export function ThemeSync() {
  const theme = useApp((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (media.matches) document.documentElement.setAttribute("data-motion", "reduced");
      else document.documentElement.removeAttribute("data-motion");
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return null;
}
