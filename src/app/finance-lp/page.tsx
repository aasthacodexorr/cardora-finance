import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { FinanceIframeClient } from "@/components/FinanceIframeClient";
import { MetaPixel } from "@/components/MetaPixel";

export const metadata: Metadata = {
  title: "Auto Financing & Pre-Approval | Cardora",
  description:
    "Get pre-approved for your next vehicle in minutes with Cardora. Good credit, bad credit or no credit — no impact to your credit score.",
};

export default function FinancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <MetaPixel />
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[70vh] flex items-center justify-center text-[16px] font-semibold text-slate-600">
              Loading financing application...
            </div>
          }
        >
          <FinanceIframeClient />
        </Suspense>
      </main>
    </div>
  );
}
