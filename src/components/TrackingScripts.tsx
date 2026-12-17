"use client";

import { useSyncExternalStore } from "react";
import { MetaPixel } from "@/components/MetaPixel";
import {
  isLiveProductionDomain,
  isTrackingEnabled,
} from "@/config/tracking";

const emptySubscribe = () => () => {};

function useIsVerifiedLiveDomain(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      isTrackingEnabled &&
      typeof window !== "undefined" &&
      isLiveProductionDomain(window.location.hostname),
    () => false
  );
}

/**
 * Centralized TrackingScripts Component
 *
 * Renders tracking scripts ONLY when:
 * 1. NEXT_PUBLIC_ENABLE_TRACKING === "true" at build time, AND
 * 2. The client's window.location.hostname matches the LIVE_DOMAINS allowlist.
 *
 * Uses useSyncExternalStore so SSR/initial hydration always render null
 * and tracking never initializes on Vercel previews, localhost, or unverified hosts.
 */
export function TrackingScripts() {
  const canTrack = useIsVerifiedLiveDomain();

  if (!canTrack) {
    return null;
  }

  return <MetaPixel />;
}
