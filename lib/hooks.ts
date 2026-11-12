"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True only after the client has mounted. Uses useSyncExternalStore so the
 *  server and first client render agree (false), then flips to true. */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
