import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  ChevronRight,
  CircleCheck,
  Laptop,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Header } from "@/components/Header";
import { CardoraLogo } from "@/components/CardoraLogo";
import {
  CARDORA_GOOGLE_REVIEWS_URL,
  CUSTOMER_STORIES,
} from "@/data/reviews";

const HOW_IT_WORKS_STEPS = [
  {
    number: "1",
    title: "1. Apply Online",
    description: "Complete a quick application in minutes.",
    icon: Laptop,
  },
  {
    number: "2",
    title: "2. Get Pre-Approved",
    description: "See your financing options with no impact to your credit score.",
    icon: CircleCheck,
  },
  {
    number: "3",
    title: "3. Choose Your Car",
    description: "Pick the right vehicle and drive away.",
    icon: CarFront,
  },
];

const VEHICLE_TYPES = [
  {
    label: "Sedan",
    param: "Sedan",
    image: "/images/vehicle-sedan.png",
  },
  {
    label: "SUV",
    param: "SUV",
    image: "/images/vehicle-suv.png",
  },
  {
    label: "Truck",
    param: "Truck",
    image: "/images/vehicle-truck.png",
  },
  {
    label: "Van",
    param: "Van",
    image: "/images/vehicle-van.png",
  },
  {
    label: "Hatchback",
    param: "Hatchback",
    image: "/images/vehicle-hatchback.png",
  },
  {
    label: "Not Sure Yet",
    param: "Not Sure",
    image: null,
  },
];

export default function HomePage() {
  return (
    <div className="desktop-scale min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#e4f4fc] via-[#cdeafa] to-[#bee2f5] pt-11 sm:pt-14 pb-2 sm:pb-4">
          <div className="mx-auto max-w-[1360px] px-5 text-center relative z-10">
            {/* Eyebrow with green hand-drawn underline */}
            <p className="text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.04em] text-[#059b56]">
              THE GENIUS WAY TO{" "}
              <span className="relative inline-block">
                BUY A CAR.
                <svg
                  viewBox="0 0 110 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-1.5 left-0 w-full h-[8px]"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6.5C32 2.2 76 1.8 108 5.2"
                    stroke="#059b56"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </p>

            {/* Main Headline */}
            <h1 className="mt-5 text-[34px] sm:text-[46px] md:text-[52px] font-extrabold tracking-[-0.028em] leading-[1.12] text-[#0f172a]">
              Your next car is closer
              <br />
              than you think.
            </h1>

            {/* Subtitle */}
            <p className="mt-4 mx-auto max-w-[560px] text-[15px] sm:text-[17px] font-medium leading-[1.5] text-[#334155]">
              Good credit, bad credit or no credit. Get pre-approved in minutes
              and see your options.
            </p>

            {/* CTA Button */}
            <div className="mt-6 flex flex-col items-center">
              <Link
                href="/finance-lp"
                className="inline-flex items-center justify-center gap-2.5 rounded-[8px] bg-[#08a95d] hover:bg-[#059652] px-8 py-3.5 text-[16px] sm:text-[17px] font-bold text-white shadow-[0_6px_20px_rgba(8,169,93,0.28)] transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Get Pre-Approved</span>
                <ArrowRight className="h-[18px] w-[18px] stroke-[2.5]" />
              </Link>

              {/* No impact trust line */}
              <div className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#1e293b]">
                <ShieldCheck className="h-[18px] w-[18px] text-[#08a95d]" />
                <span>No impact to your credit score.</span>
              </div>
            </div>
          </div>

          {/* Seamless Transparent Vehicle Trio */}
          <div className="mx-auto max-w-[780px] px-4 mt-4 sm:mt-6 pb-4 sm:pb-6">
            <Image
              src="/images/hero-vehicles.png"
              alt="Pickup truck, SUV, and sedan available through Cardora pre-approval"
              width={1376}
              height={280}
              priority
              className="w-full h-auto object-contain select-none pointer-events-none"
            />
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section
          id="how-it-works"
          className="scroll-mt-[72px] bg-white py-14 sm:py-10"
        >
          <div className="mx-auto max-w-[920px] px-5">
            <h2 className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0f172a]">
              How It Works
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-8 md:gap-4">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <React.Fragment key={step.number}>
                    <div className="flex flex-col items-center text-center px-2">
                      <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#dff7ec]">
                        <Icon className="h-[26px] w-[26px] text-[#07a158] stroke-[2]" />
                      </div>
                      <h3 className="mt-4 text-[17px] font-extrabold text-[#0f172a]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-[230px] text-[13.5px] font-medium leading-[1.45] text-[#475569]">
                        {step.description}
                      </p>
                    </div>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
                      <div
                        className="hidden md:flex items-center justify-center pt-4 text-[#94a3b8]"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-5 w-5 stroke-[1.75]" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>

        {/* VEHICLE TYPE SELECTOR SECTION */}
        <section
          id="vehicle-types"
          className="scroll-mt-[72px] bg-[#eaf6fc] py-14 sm:py-6"
        >
          <div className="mx-auto max-w-[940px] px-5">
            <h2 className="text-center text-[26px] sm:text-[33px] font-extrabold tracking-[-0.02em] text-[#0f172a]">
              What type of vehicle are you looking for?
            </h2>

            <div className="mt-9 mb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {VEHICLE_TYPES.map((vehicle) => (
                <Link
                  key={vehicle.label}
                  href={`/finance-lp?vehicle_type=${encodeURIComponent(vehicle.param)}`}
                  className="group flex items-center justify-between gap-3 rounded-[11px] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)] border border-white hover:border-[#08a95d]/45 hover:shadow-[0_8px_22px_rgba(8,169,93,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex h-[54px] w-[112px] items-center justify-center shrink-0">
                    {vehicle.image ? (
                      <Image
                        src={vehicle.image}
                        alt={vehicle.label}
                        width={220}
                        height={110}
                        className="h-[50px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex">
                        <CarFront className="h-14 w-14 text-[#08a95d] stroke-[2]" />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1 pr-1">
                    <span className="text-[15px] font-extrabold text-[#0f172a] group-hover:text-[#059b56] transition-colors">
                      {vehicle.label}
                    </span>
                    <ChevronRight className="h-5 w-5 text-[#08a95d] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMER STORIES & GOOGLE REVIEWS SECTION */}
        <section
          id="customer-stories"
          className="scroll-mt-[72px] bg-white pt-14 sm:pt-5 pb-10"
        >
          <div className="mx-auto max-w-[1260px] px-5">
            <h2 className="text-center text-[28px] sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0f172a]">
              Real people. Real stories.
            </h2>
            <p className="mt-2 text-center text-[14.5px] sm:text-[15.5px] font-medium text-[#475569]">
              Hear from our customers who got approved and drove away with
              confidence.
            </p>
            {/* 3 Story Photo Cards */}
            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-7 px-5">
              {CUSTOMER_STORIES.map((story) => (
                <article key={story.id} className="flex flex-col">
                  <div className="overflow-hidden rounded-[11px] border border-slate-100 shadow-sm aspect-[16/10.5]">
                    <Image
                      src={story.image}
                      alt={story.imageAlt}
                      width={800}
                      height={525}
                      className="h-full w-full object-cover object-[center_18%] transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-4">
                    <p className="text-[14px] font-semibold leading-[1.55] text-[#1e293b]">
                      <span
                        className="mr-1.5 inline-block text-[20px] font-extrabold leading-none text-[#08a95d] align-middle"
                        aria-hidden="true"
                      >
                        “
                      </span>
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <p className="mt-2 text-[14px] font-extrabold text-[#0f172a]">
                      — {story.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div id="reviews" className="mt-8">
              <a
                href={CARDORA_GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cardora on Google: 4.8 out of 5 stars from more than 1,200 reviews"
                className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[#0f172a] transition-opacity hover:opacity-80"
              >
                <Image
                  src="/images/google-logo.png"
                  alt="Google"
                  width={256}
                  height={87}
                  className="h-8 w-auto"
                />
                <span
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      className="h-5 w-5 fill-[#fbbc04] text-[#fbbc04]"
                    />
                  ))}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-6 w-px bg-slate-300 sm:block"
                />
                <span className="text-[16px] font-bold sm:text-[17px]">
                  1,200+ Reviews
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-6 w-px bg-slate-300 sm:block"
                />
                <span className="text-[16px] font-bold sm:text-[17px]">
                  4.8 Average Rating
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 bg-[#f8fafc]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="grid gap-10 py-12 text-center sm:py-14 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-12 md:text-left">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start">
              <Link href="/" aria-label="Cardora Home">
                <CardoraLogo />
              </Link>
              <p className="mt-4 max-w-[320px] text-[14px] leading-[1.65] text-slate-600">
                The genius way to buy a car. Good credit, bad credit or no
                credit, we help you get pre-approved in minutes.
              </p>
            </div>

            {/* Explore */}
            <nav aria-label="Footer navigation">
              <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-[#0f172a]">
                Explore
              </h3>
              <ul className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-0.5 md:mt-4 md:flex-col md:items-start md:gap-1">
                {[
                  { label: "How It Works", href: "/#how-it-works" },
                  { label: "Customer Stories", href: "/#customer-stories" },
                  { label: "Reviews", href: "/#reviews" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-[14.5px] font-semibold text-slate-600 transition-colors hover:text-[#08a95d]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Get started */}
            <div className="flex flex-col items-center md:items-start">
              <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-[#0f172a]">
                Ready to drive?
              </h3>
              <p className="mt-4 text-[14px] leading-[1.6] text-slate-600">
                See your options today. It only takes a few minutes.
              </p>
              <Link
                href="/finance-lp"
                className="mt-5 inline-flex w-full max-w-[320px] items-center justify-center gap-2 rounded-[8px] bg-[#08a95d] px-6 py-3 text-[15px] font-bold text-white shadow-sm transition-all hover:bg-[#059652] active:scale-[0.99] md:w-auto"
              >
                Get Pre-Approved
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-slate-500">
                <ShieldCheck
                  className="h-4 w-4 text-[#08a95d]"
                  aria-hidden="true"
                />
                No impact to your credit score.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-center gap-2 border-t border-slate-200/80 py-6 text-center text-[13px] text-slate-500 sm:flex-row sm:justify-between sm:text-left">
            <p className="font-medium">© 2026 Cardora. All rights reserved.</p>
            <p className="font-medium">Brampton, Ontario</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
