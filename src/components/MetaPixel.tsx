"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const PIXEL_ID = "832054423027972";
const PIXEL_PATHS = new Set(["/finance-lp", "/thank-you"]);
let pixelInitialized = false;

declare global {
  interface Window {
    fbq?: (...args: string[]) => void;
  }
}

export function MetaPixel() {
  const pathname = usePathname();

  if (!PIXEL_PATHS.has(pathname)) {
    return null;
  }

  return (
    <>
      <Script id="meta-pixel-bootstrap" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[]}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');`}
      </Script>
      <Script
        id="meta-pixel"
        src="https://connect.facebook.net/en_US/fbevents.js"
        strategy="afterInteractive"
        onReady={() => {
          if (!PIXEL_PATHS.has(window.location.pathname) || !window.fbq) {
            return;
          }

          if (!pixelInitialized) {
            window.fbq("init", PIXEL_ID);
            pixelInitialized = true;
          }

          window.fbq("track", "PageView");
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
