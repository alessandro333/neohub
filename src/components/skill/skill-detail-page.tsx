"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { Share2, Bookmark, Link2, Linkedin, Mail } from "lucide-react";
import { StatusBar } from "@/components/shared/status-bar";
import { BackNav } from "@/components/shared/back-nav";
import { MobileShell } from "@/components/shared/mobile-shell";
import { StarRating } from "@/components/home/star-rating";
import { useState, useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface PricingTier {
  label: string;
  price: string;
  description: string;
  popular?: boolean;
}

interface Review {
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  initials?: string;
  avatarColor?: string;
}

interface SkillDetailPageProps {
  title: string;
  subtitle: string;
  rating: number;
  reviewCount: string;
  tags: { label: string; color: string }[];
  heroImage: string;
  aboutText: string;
  learnsChips: string[];
  pricing?: PricingTier[];
  installLabel?: string;
  reviews: Review[];
  /** Optional extra content block inserted after the about section */
  extraContent?: ReactNode;
}

export function SkillDetailPage({
  title,
  subtitle,
  rating,
  reviewCount,
  tags,
  heroImage,
  aboutText,
  learnsChips,
  pricing,
  installLabel,
  reviews,
  extraContent,
}: SkillDetailPageProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Close share menu on click outside
  useEffect(() => {
    if (!showShareMenu) return;
    function handleClick(e: MouseEvent) {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShowShareMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [showShareMenu]);

  const handleBookmark = () => {
    if (bookmarked) {
      setBookmarked(false);
      setToastMessage("Removed from favorites");
    } else {
      setBookmarked(true);
      setToastMessage("Added to your favorites");
    }
  };

  const handleShareOption = (label: string) => {
    setShowShareMenu(false);
    setToastMessage(label === "Copy Link" ? "Link copied!" : `${label}!`);
  };

  return (
    <MobileShell>
      <StatusBar />

      <BackNav
        rightActions={
          <>
            <div className="relative" ref={shareRef}>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
                onClick={() => setShowShareMenu((v) => !v)}
              >
                <Share2 className="h-4 w-4 text-text-primary" />
              </button>
              {showShareMenu && (
                <div className="absolute right-0 top-full mt-2 w-[200px] rounded-lg border border-border-subtle bg-card-bg shadow-xl z-50">
                  <button
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-pill-bg"
                    onClick={() => handleShareOption("Copy Link")}
                  >
                    <Link2 className="h-4 w-4" />
                    Copy Link
                  </button>
                  <button
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-pill-bg"
                    onClick={() => handleShareOption("Share to LinkedIn")}
                  >
                    <Linkedin className="h-4 w-4" />
                    Share to LinkedIn
                  </button>
                  <button
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-text-primary hover:bg-pill-bg"
                    onClick={() => handleShareOption("Share via Email")}
                  >
                    <Mail className="h-4 w-4" />
                    Share via Email
                  </button>
                </div>
              )}
            </div>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
              onClick={handleBookmark}
            >
              <Bookmark
                className={`h-4 w-4 text-text-primary ${bookmarked ? "fill-text-primary" : ""}`}
              />
            </button>
          </>
        }
      />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-5 px-5 pb-8 pt-2">
          {/* Hero image */}
          <img
            src={heroImage}
            alt={title}
            className="h-[220px] w-full rounded-xl object-cover shadow-md"
          />

          {/* Title & meta */}
          <div className="flex flex-col gap-2">
            <h1
              className="font-bold text-text-primary"
              style={{ fontSize: 26, lineHeight: "32px" }}
            >
              {title}
            </h1>
            <p className="text-sm text-text-secondary">{subtitle}</p>

            {/* Rating row */}
            <div className="flex items-center gap-2">
              <StarRating rating={rating} />
              <span className="text-xs text-text-tertiary">
                ({reviewCount} reviews)
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((tag) => (
                <Link key={tag.label} href="/explore">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-medium text-text-primary"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Pricing cards */}
          {pricing && pricing.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-base font-bold text-text-primary">Pricing</h2>
              <div className="flex gap-3">
                {pricing.map((tier) => (
                  <div
                    key={tier.label}
                    className="relative flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-border-subtle bg-card-bg p-4"
                  >
                    {tier.popular && (
                      <span className="absolute -top-2.5 rounded-full bg-accent-warm px-2.5 py-0.5 text-[10px] font-bold uppercase text-text-on-dark">
                        Popular
                      </span>
                    )}
                    <span className="text-xs font-semibold text-text-secondary">
                      {tier.label}
                    </span>
                    <span className="text-lg font-bold text-text-primary">
                      {tier.price}
                    </span>
                    <span className="text-center text-[11px] leading-tight text-text-tertiary">
                      {tier.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Install button */}
          <Link
            href="/permissions"
            className="flex w-full items-center justify-center rounded-md bg-pill-active py-3.5 text-sm font-semibold text-text-on-dark"
          >
            {installLabel ?? "Install Skill"}
          </Link>

          {/* About this skill */}
          <div className="flex flex-col gap-2">
            <h2 className="text-base font-bold text-text-primary">
              About this skill
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              {aboutText}
            </p>
          </div>

          {/* Extra content (e.g. native ad) */}
          {extraContent}

          {/* What NEO learns */}
          <div className="flex flex-col gap-2">
            <h2 className="text-base font-bold text-text-primary">
              What NEO learns
            </h2>
            <div className="flex flex-wrap gap-2">
              {learnsChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-pill-bg px-3 py-1.5 text-xs font-medium text-text-primary"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="flex flex-col gap-3">
            <h2 className="text-base font-bold text-text-primary">Reviews</h2>
            <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-col">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-card-bg p-4"
              >
                <div className="flex items-center gap-3">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white"
                      style={{ backgroundColor: review.avatarColor || "#C4956A" }}
                    >
                      {review.initials || review.name.split(" ").map(n => n[0]).join("")}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-text-primary">
                      {review.name}
                    </span>
                    <span className="text-[11px] text-text-tertiary">
                      {review.date}
                    </span>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="text-sm leading-relaxed text-text-secondary">
                  {review.text}
                </p>
              </div>
            ))}
            </div>
          </div>
        </div>

        {/* Toast */}
        <div className={`pointer-events-none fixed bottom-8 left-0 right-0 z-50 flex justify-center transition-opacity duration-300 ${toastMessage ? "opacity-100" : "opacity-0"}`}>
          <div className="rounded-lg bg-pill-active px-5 py-3 text-sm font-medium text-text-on-dark shadow-lg">
            {toastMessage}
          </div>
        </div>
      </div>
    </MobileShell>
  );
}
