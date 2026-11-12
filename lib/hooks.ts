"use client";

import { useEffect, useState } from "react";

/** True only after the client has mounted — use to avoid hydration mismatches
 *  when reading persisted state (theme, audio, storage…). */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
