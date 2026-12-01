"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck, AlertCircle } from "lucide-react";
import { CARDORA_FINANCE_IFRAME_URL } from "@/data/reviews";

const ALLOWED_IFRAME_ORIGIN = "https://cardora.zopsoftware.com";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export function FinanceIframeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [iframeHeight, setIframeHeight] = useState<number>(1040);
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");

  const vehicleType = searchParams.get("vehicle_type");

  const iframeSrc = useMemo(() => {
    const query = searchParams.toString();
    return query
      ? `${CARDORA_FINANCE_IFRAME_URL}?${query}`
      : CARDORA_FINANCE_IFRAME_URL;
  }, [searchParams]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== ALLOWED_IFRAME_ORIGIN) return;

      const data = event.data;

      if (typeof data === "string") {
        switch (data) {
          case "alertFire":
            setSubmissionStatus("submitting");
            break;
          case "alertSuccessUpdate":
            setSubmissionStatus("success");
            break;
          case "alertErrorUpdate":
            setSubmissionStatus("error");
            break;
          case "alertClose":
            setSubmissionStatus("idle");
            break;
          case "redirectToThankYouPage":
          case "redirectToThankYouPageForFinance":
          case "redirectToAlternateThankYouPage":
            router.push("/thank-you");
            break;
          default:
            break;
        }
        return;
      }

      if (
        data &&
        typeof data === "object" &&
        data.type === "css" &&
        data.element_id === "financing_form" &&
        typeof data.value === "number"
      ) {
        setIframeHeight(Math.max(960, Math.ceil(data.value) + 260));
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-6 sm:py-10">
      {/* Top context bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eaf6fc] border border-[#cdeafa] px-4 sm:px-6 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0f172a] hover:text-[#08a95d] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          {vehicleType && (
            <span className="inline-flex items-center rounded-full bg-white border border-[#08a95d]/30 px-3 py-1 text-[12.5px] font-bold text-[#059b56]">
              Vehicle Type: {vehicleType}
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#334155]">
          <ShieldCheck className="h-4 w-4 text-[#08a95d]" />
          <span>No impact to your credit score</span>
        </div>
      </div>

      {/* Submission Feedback Banner / Overlay */}
      {submissionStatus !== "idle" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl border border-slate-100">
            {submissionStatus === "submitting" && (
              <>
                <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#08a95d]" />
                <h2 className="mt-4 text-[18px] font-extrabold text-[#0f172a]">
                  Sending your request...
                </h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  Please wait while we securely process your application.
                </p>
              </>
            )}

            {submissionStatus === "success" && (
              <>
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#08a95d]" />
                <h2 className="mt-4 text-[18px] font-extrabold text-[#0f172a]">
                  Thank You!
                </h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  Your request has been sent. Redirecting...
                </p>
              </>
            )}

            {submissionStatus === "error" && (
              <>
                <AlertCircle className="mx-auto h-11 w-11 text-red-500" />
                <h2 className="mt-4 text-[18px] font-extrabold text-[#0f172a]">
                  Submission Issue
                </h2>
                <p className="mt-1 text-[14px] text-slate-600">
                  There were errors submitting the form. Please review your
                  entries and try again.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionStatus("idle")}
                  className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#08a95d] px-5 py-2 text-[14px] font-bold text-white hover:bg-[#059652]"
                >
                  Review Form
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Cardora Finance iFrame Container */}
      <div className="relative rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)] overflow-hidden">
        {!iframeLoaded && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <Loader2 className="h-8 w-8 animate-spin text-[#08a95d]" />
            <p className="mt-3 text-[14px] font-medium">
              Loading Cardora Pre-Approval Application...
            </p>
          </div>
        )}

        <iframe
          id="financing_form"
          name="iframe_a"
          src={iframeSrc}
          title="Express Checkout - Finance"
          allow="payment"
          onLoad={() => setIframeLoaded(true)}
          className={`w-full border-0 block transition-[height] duration-300 ease-out ${
            iframeLoaded ? "opacity-100" : "opacity-0 h-0 min-h-0"
          }`}
          style={
            iframeLoaded
              ? { minHeight: "960px", height: `${iframeHeight}px` }
              : undefined
          }
        />
      </div>
    </div>
  );
}
