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
      <div className="relative mt-8 max-w-[1040px] mx-auto">
        <button
          type="button"
          onClick={() => scrollByCard("prev")}
          aria-label="Previous review"
          className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-700 hover:bg-slate-50 hover:text-[#00af66] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 px-1"
        >
          {CARDORA_GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.5px)] rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-full bg-[#512da8] text-white flex items-center justify-center text-[20px] font-semibold shrink-0">
                    {review.initial}
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#0f172a] leading-snug">
                      {review.author}
                    </h3>
                    <div className="flex items-center gap-0.5 mt-1">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#fbbf24] text-[#fbbf24]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-[#334155]">
                  {review.text}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200/70 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/google-g-icon.jpg"
                    alt="Google"
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] rounded-full object-contain"
                  />
                  <span className="text-[12.5px] font-bold text-slate-600">
                    Google Review
                  </span>
                </div>
                <span className="text-[11.5px] font-semibold text-[#00af66]">
                  Verified
                </span>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByCard("next")}
          aria-label="Next review"
          className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white border border-slate-200 shadow-md items-center justify-center text-slate-700 hover:bg-slate-50 hover:text-[#00af66] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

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
