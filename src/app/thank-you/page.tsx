import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { MetaPixel } from "@/components/MetaPixel";

export const metadata: Metadata = {
  title: "Thank You | Cardora",
  description:
    "Thank you for submitting your financing application! Our team responds within 2 Business Hours.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <MetaPixel />
      <Header />

      <main className="flex-1 flex flex-col">
        <section className="pt-14 sm:pt-20 pb-12 px-5 bg-gradient-to-b from-[#e4f4fc] to-white text-center">
          <div className="mx-auto max-w-[720px] flex flex-col items-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#dff7ec]">
              <CheckCircle2 className="h-9 w-9 text-[#08a95d]" />
            </div>

            <h1 className="text-[28px] sm:text-[40px] font-extrabold tracking-[-0.02em] text-[#0f172a]">
              Thank you for submitting your form!
            </h1>

            <p className="mt-3 text-[18px] sm:text-[22px] font-semibold text-[#334155]">
              We respond within 2 Business Hours.
            </p>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-[10px] bg-[#08a95d] hover:bg-[#059652] px-8 py-3.5 text-[16px] font-bold text-white shadow-sm transition-all hover:-translate-y-0.5"
              >
                Go Back to Home Page
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[980px] px-5 pb-16">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/thanks-car.jpg"
              alt="Cardora delivery van and happy family welcoming their new vehicle"
              width={980}
              height={399}
              priority
              className="w-full h-auto object-contain mix-blend-multiply"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
