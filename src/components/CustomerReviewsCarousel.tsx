"use client";

import React, { useRef } from "react";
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
    const card = container.querySelector<HTMLElement>("[data-review-card]");
    const gap = 24;
    const cardWidth = card ? card.getBoundingClientRect().width + gap : container.clientWidth;
    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div id="reviews" className="scroll-mt-[88px] mt-9 px-3">
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none px-0.5 pb-3"
        >
          {CARDORA_GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              data-review-card
              className="flex min-h-[220px] min-w-[calc(100%-12px)] snap-start flex-col rounded-[12px] border border-slate-200 bg-white p-6 shadow-[0_5px_18px_rgba(15,23,42,0.06)] sm:min-w-[calc((100%-24px)/2)] lg:min-w-[calc((100%-48px)/3)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#edf4ff] text-[16px] font-extrabold text-[#2563eb]">
                  {review.initial}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[14.5px] font-extrabold text-[#111827]">
                    {review.author}
                  </h3>
                  <div className="mt-1 flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-[14px] w-[14px] fill-[#fbbf24] text-[#fbbf24]"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-5 flex-1 text-[14px] font-semibold leading-[1.65] text-[#1e293b]">
                <span
                  className="mr-1.5 inline-block text-[20px] font-extrabold leading-none text-[#08a95d] align-middle"
                  aria-hidden="true"
                >
                  “
                </span>
                {review.text}
              </p>
              <a
                href={CARDORA_GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center text-[13px] font-bold text-[#00af66] hover:underline"
              >
                View on Google
              </a>
            </article>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            aria-label="Previous review"
            className="h-9 w-9 cursor-pointer rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700"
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
            className="h-9 w-9 cursor-pointer rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
