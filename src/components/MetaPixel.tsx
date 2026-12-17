"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  isLiveProductionDomain,
  isTrackingEnabled,
  TRACKING_IDS,
} from "@/config/tracking";

const LANDING_PIXEL_ID = TRACKING_IDS.landingMetaPixelId;
const FUNNEL_PIXEL_ID = TRACKING_IDS.funnelMetaPixelId;
const THANK_YOU_PATH = "/thank-you";

const PIXEL_BY_PATH: Record<string, string> = {
  "/": LANDING_PIXEL_ID,
  "/finance-lp": FUNNEL_PIXEL_ID,
  [THANK_YOU_PATH]: FUNNEL_PIXEL_ID,
};

const initializedPixels = new Set<string>();
const emptySubscribe = () => () => {};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function normalizePathname(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function MetaPixel() {
  const pathname = usePathname();
  const normalizedPath = normalizePathname(pathname);
  const pixelId = PIXEL_BY_PATH[normalizedPath];

  const canLoad = useSyncExternalStore(
    emptySubscribe,
    () =>
      isTrackingEnabled &&
      typeof window !== "undefined" &&
      isLiveProductionDomain(window.location.hostname),
    () => false
  );

  const [shouldInjectInitialLead] = useState(
    () => normalizedPath === THANK_YOU_PATH
  );
  const lastTrackedPath = useRef<string | null>(null);
  const hasBootstrapped = useRef(false);

  const initializeAndTrack = useCallback(() => {
    if (!isTrackingEnabled || !canLoad) return;

    if (!pixelId) {
      lastTrackedPath.current = null;
      return;
    }

    if (!window.fbq) return;

    if (!hasBootstrapped.current) {
      hasBootstrapped.current = true;
      initializedPixels.add(pixelId);
      lastTrackedPath.current = normalizedPath;
      return;
    }

    if (!initializedPixels.has(pixelId)) {
      window.fbq("init", pixelId);
      initializedPixels.add(pixelId);
    }

    if (lastTrackedPath.current === normalizedPath) return;

    lastTrackedPath.current = normalizedPath;

    window.fbq("trackSingle", pixelId, "PageView");

    if (normalizedPath === THANK_YOU_PATH) {
      window.fbq("trackSingle", pixelId, "Lead");
    }
  }, [canLoad, normalizedPath, pixelId]);

  useEffect(() => {
    initializeAndTrack();
  }, [initializeAndTrack]);

  if (!isTrackingEnabled || !canLoad || !pixelId) {
    return null;
  }

  const bootstrapScript = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`;

  return (
    <>
      <Script
        id="meta-pixel-bootstrap"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: bootstrapScript }}
        onReady={() => {
          hasBootstrapped.current = true;
          initializedPixels.add(pixelId);
          lastTrackedPath.current = normalizedPath;
        }}
      />

      {shouldInjectInitialLead && normalizedPath === THANK_YOU_PATH && (
        <Script
          id="meta-pixel-lead"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: "\nfbq('track', 'Lead');\n" }}
        />
      )}

      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
