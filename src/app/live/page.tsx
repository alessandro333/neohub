/* eslint-disable @next/next/no-img-element */
"use client";

import { Clock, Pause, SkipForward, Hand, Battery, Wifi } from "lucide-react";
import { MobileShell } from "@/components/shared/mobile-shell";
import { StatusBar } from "@/components/shared/status-bar";

export default function LivePage() {
  return (
    <MobileShell>
      <StatusBar />

      {/* Full scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Hero section */}
        <div className="relative h-[240px] overflow-hidden">
          <img
            src="/images/live-hero.jpg"
            alt="Live skill hero"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />

          {/* HUD Badge — bottom left */}
          <div className="absolute bottom-[44px] left-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-[12px] font-semibold text-white">
              Chef&apos;s Table · Active
            </span>
          </div>

          {/* LIVE badge — bottom right */}
          <div className="absolute bottom-[44px] right-4 flex items-center gap-1 rounded-full bg-[#E84539]/50 px-2.5 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="text-[10px] font-bold text-white">LIVE</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4 px-4 py-5">
          {/* Task Progress card */}
          <div className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-card-bg p-4 shadow-sm">
            {/* Header row */}
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-semibold text-text-primary">
                Coq au Vin
              </span>
              <span className="rounded-md bg-accent-warm px-2 py-1 text-xs font-bold text-white">
                Step 4/8
              </span>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-text-secondary" />
              <span className="text-[12px] text-text-secondary">
                Est. 22 min remaining
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 w-full rounded-full bg-pill-bg">
              <div className="h-full w-1/2 rounded-full bg-accent-warm" />
            </div>

            {/* Divider */}
            <div className="h-px bg-border-subtle" />

            {/* Next step */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-text-tertiary">
                Next step
              </span>
              <p
                className="text-[13px] font-medium text-text-primary"
                style={{ lineHeight: 1.4 }}
              >
                Reduce heat and add wine — NEO will alert you when ready.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Pause, label: "Pause" },
              { icon: SkipForward, label: "Skip Step" },
              { icon: Hand, label: "Take Over" },
            ].map((action) => (
              <button
                key={action.label}
                className="flex flex-col items-center justify-center gap-1.5 rounded-md border border-border-subtle bg-card-bg p-3"
              >
                <action.icon className="h-5 w-5 text-text-primary" />
                <span className="text-[11px] font-medium text-text-primary">
                  {action.label}
                </span>
              </button>
            ))}
          </div>

          {/* NEO's Notes */}
          <div className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-card-bg p-3.5">
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#D4A64E]" />
              <span className="text-[13px] font-semibold text-text-primary">
                NEO&apos;s Notes
              </span>
              <span className="ml-auto text-[11px] text-text-tertiary">
                Just now
              </span>
            </div>
            {/* Body */}
            <p
              className="italic text-[13px] text-text-secondary"
              style={{ lineHeight: 1.5 }}
            >
              &ldquo;The chicken is browning nicely. I&apos;d suggest a Burgundy
              pairing if you have one.&rdquo;
            </p>
          </div>

          {/* Bottom status row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Battery className="h-3.5 w-3.5 text-text-secondary" />
              <span className="text-[11px] text-text-secondary">
                NEO Battery: 78%
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-accent-sage" />
              <span className="text-[11px] text-accent-sage">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
