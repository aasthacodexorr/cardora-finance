"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CardoraLogo } from "./CardoraLogo";

const NAV_ITEMS = [
  { label: "How It Works", sectionId: "how-it-works" },
  { label: "Customer Stories", sectionId: "customer-stories" },
  { label: "Reviews", sectionId: "reviews" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="mx-auto flex h-[72px] max-w-[1300px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label="Cardora Home"
          className="focus:outline-none"
          onClick={(e) => {
            setMobileOpen(false);
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <CardoraLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.sectionId}
              href={`/#${item.sectionId}`}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="text-[14px] font-semibold text-[#1f2937] hover:text-[#00af66] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/finance-lp"
            className="inline-flex items-center justify-center rounded-[7px] bg-[#08a95d] hover:bg-[#059652] px-5 py-2.5 text-[14px] font-bold text-white shadow-sm transition-all active:scale-[0.99]"
          >
            Get Pre-Approved
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-5 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => handleSectionClick(e, item.sectionId)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-[#1f2937] hover:bg-slate-50 hover:text-[#00af66]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/finance-lp"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-[8px] bg-[#08a95d] hover:bg-[#059652] px-5 py-3 text-[15px] font-bold text-white"
              >
                Get Pre-Approved
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
