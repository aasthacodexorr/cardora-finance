import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { TrackingScripts } from "@/components/TrackingScripts";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Cardora — The Genius Way to Buy a Car",
  description:
    "Good credit, bad credit or no credit. Get pre-approved in minutes and see your options with no impact to your credit score.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/icon.png", type: "image/png", sizes: "180x180" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111827] selection:bg-[#00af66]/15 selection:text-[#0d2238]">
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
