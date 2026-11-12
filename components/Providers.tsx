"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";
import { ThemeSync } from "@/components/theme/ThemeSync";
import { Toaster } from "@/components/ui/Toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useApp.persist.rehydrate();
  }, []);

  return (
    <>
      {children}
      <ThemeSync />
      <Toaster />
    </>
  );
}
