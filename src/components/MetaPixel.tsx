
"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

const LANDING_PIXEL_ID = "1616105616938806";
const FUNNEL_PIXEL_ID = "832054423027972";
const THANK_YOU_PATH = "/thank-you";

const PIXEL_BY_PATH: Record<string, string> = {
  "/": LANDING_PIXEL_ID,
  "/finance-lp": FUNNEL_PIXEL_ID,
  [THANK_YOU_PATH]: FUNNEL_PIXEL_ID,
};

const initializedPixels = new Set<string>();

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function normalizePathname(pathname: string) {
  return pathname.length > 1
    ? pathname.replace(/\/+$/, "")
    : pathname;
}

export function MetaPixel() {
  const pathname = usePathname();
  const normalizedPath = normalizePathname(pathname);
  const pixelId = PIXEL_BY_PATH[normalizedPath];

  const lastTrackedPath = useRef<string | null>(normalizedPath);
  const hasBootstrapped = useRef(false);

  const initializeAndTrack = useCallback(() => {
    if (!pixelId) {
      lastTrackedPath.current = null;
      return;
    }

    if (!window.fbq || !hasBootstrapped.current) return;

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
  }, [normalizedPath, pixelId]);

  const handleBootstrapReady = useCallback(() => {
    if (hasBootstrapped.current) return;

    hasBootstrapped.current = true;
    initializedPixels.add(pixelId);
    lastTrackedPath.current = normalizedPath;
  }, [normalizedPath, pixelId]);

  useEffect(() => {
    initializeAndTrack();
  }, [initializeAndTrack]);

  if (!pixelId) return null;

  const leadBootstrapCall =
    normalizedPath === THANK_YOU_PATH ? "fbq('track','Lead');" : "";
  const bootstrapScript = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');${leadBootstrapCall}`;

  return (
    <>
      <Script
        id="meta-pixel-bootstrap"
        strategy="afterInteractive"
        onReady={handleBootstrapReady}
      >
        {bootstrapScript}
      </Script>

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
