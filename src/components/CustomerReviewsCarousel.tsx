"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import {
  CARDORA_GOOGLE_REVIEWS,
  CARDORA_GOOGLE_REVIEWS_URL,
} from "@/data/reviews";

export function CustomerReviewsCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cardWidth = container.clientWidth >= 768 ? container.clientWidth / 3 : container.clientWidth;
    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div id="reviews" className="scroll-mt-[88px] mt-10">
      {/* Centered Google Rating Summary Bar matching design */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 py-3 px-4">
        <a
          href={CARDORA_GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 group"
          aria-label="View Cardora Google Reviews"
        >
          <Image
            src="/images/google-logo.png"
            alt="Google"
            width={92}
            height={31}
            className="h-[24px] w-auto object-contain"
          />
          <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-[18px] w-[18px] fill-[#fbbf24] text-[#fbbf24]"
              />
            ))}
          </div>
          <span className="hidden sm:inline-block h-4 w-px bg-slate-300" />
          <span className="text-[14.5px] font-bold text-[#111827] group-hover:text-[#00af66] transition-colors">
            120+ Reviews
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-slate-300" />
          <span className="text-[14.5px] font-bold text-[#111827]">
            5.0 Average Rating
          </span>
        </a>
      </div>

      {/* Live Cardora Google Reviews Carousel */}
      <div className="relative sm:hidden flex mt-8 max-w-[1360px] mx-auto">
      
        {/* Mobile scroll controls */}
        <div className="flex sm:hidden items-center justify-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            aria-label="Previous review"
            className="h-9 w-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <a
            href={CARDORA_GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-semibold text-[#00af66] underline"
          >
            View all on Google
          </a>
          <button
            type="button"
            onClick={() => scrollByCard("next")}
            aria-label="Next review"
            className="h-9 w-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
