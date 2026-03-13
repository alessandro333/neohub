"use client";

import { Star, ThumbsUp } from "lucide-react";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { BackNav } from "@/components/shared/back-nav";

const ratingBars = [
  { stars: 5, percent: 78 },
  { stars: 4, percent: 14 },
  { stars: 3, percent: 5 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 1 },
];

const reviews = [
  {
    initials: "JM",
    color: "#C4956A",
    name: "Jake M.",
    date: "March 3, 2026",
    rating: 5,
    text: "Made carbonara last Tuesday. I actually cried. My wife thought I hired a private chef.",
  },
  {
    initials: "SK",
    color: "#9BB09A",
    name: "Sarah K.",
    date: "February 25, 2026",
    rating: 5,
    text: "The Elite tier is worth every penny. NEO learned my husband\u2019s dairy allergy after one conversation and never forgot.",
  },
  {
    initials: "MT",
    color: "#7B8FA1",
    name: "Marcus T.",
    date: "February 20, 2026",
    rating: 4,
    text: "Incredible but still learning regional cuisines. Asked for authentic Oaxacan mole and it was close but not quite. Update incoming apparently.",
  },
];

function Stars({ count, size }: { count: number; size: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-[${size}px] w-[${size}px]`}
          style={{ width: size, height: size }}
          fill={i < count ? "#D4A64E" : "transparent"}
          stroke={i < count ? "#D4A64E" : "#B5A99B"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <MobileShell>
      <StatusBar />
      <BackNav title="Reviews & Community" subtitle="Chef's Table" />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-5 px-5 pb-6 pt-2">
          {/* Overall Rating Card */}
          <div className="flex gap-5 rounded-md border border-border-subtle bg-card-bg p-5">
            {/* Left side */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[36px] font-bold leading-tight text-text-primary">
                4.9
              </span>
              <Stars count={5} size={14} />
              <span className="text-[12px] text-text-secondary">
                2,341 reviews
              </span>
            </div>

            {/* Right side - bar chart */}
            <div className="flex flex-1 flex-col justify-center gap-1.5">
              {ratingBars.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-2">
                  <span className="w-3 text-[12px] text-text-secondary">
                    {bar.stars}
                  </span>
                  <div className="h-[6px] flex-1 rounded-full bg-pill-bg">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${bar.percent}%`,
                        backgroundColor: "#C4956A",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Reviews Header */}
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold text-text-primary">
              Verified NEO Owner Reviews
            </span>
            <span className="text-[12px] text-accent-warm">Most Recent</span>
          </div>

          {/* Review Cards */}
          <div className="flex flex-col gap-3">
            {reviews.map((review) => (
              <div
                key={review.initials}
                className="flex flex-col gap-2.5 rounded-md border border-border-subtle bg-card-bg p-4"
              >
                {/* Top row */}
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                    style={{ backgroundColor: review.color }}
                  >
                    {review.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-semibold text-text-primary">
                      {review.name}
                    </span>
                    <span className="text-[11px] text-text-tertiary">
                      {review.date}
                    </span>
                  </div>
                </div>

                {/* Stars */}
                <Stars count={review.rating} size={12} />

                {/* Review text */}
                <p className="text-[13px] leading-[1.5] text-text-primary">
                  {review.text}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom area */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-pill-bg px-4 py-2">
              <ThumbsUp className="h-3.5 w-3.5 text-text-secondary" />
              <span className="text-[13px] text-text-secondary">
                Was this helpful?
              </span>
            </div>

            <button className="w-full rounded-md bg-pill-active py-2 text-[15px] font-semibold text-text-on-dark">
              Write a Review
            </button>
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
