import { useSyncExternalStore } from "react";

/** The `?next=` page to return to after signing in. Only paths on this site are accepted. */
export function getNextPath(): string | null {
  const next = new URLSearchParams(globalThis.location.search).get("next");
  if (!next?.startsWith("/")) return null;
  try {
    // Resolving it catches tricks like "//evil.com" and "/\evil.com"
    const url = new URL(next, globalThis.location.origin);
    return url.origin === globalThis.location.origin ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
}

const subscribe = () => () => {};

export function useNextPath(): string | null {
  return useSyncExternalStore(subscribe, getNextPath, () => null);
}
