/* eslint-disable @next/next/no-img-element */
"use client";

import { Star } from "lucide-react";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { BackNav } from "@/components/shared/back-nav";

const staffPicks = [
  {
    name: "Morning Routine",
    description: "Start your day right",
    icon: "/images/icon-morning-routine.jpg",
    rating: 4.8,
  },
  {
    name: "Yoga Coach",
    description: "Personalized sessions",
    icon: "/images/yoga-coach.jpg",
    rating: 4.7,
  },
  {
    name: "Chef's Table",
    description: "Michelin-star cooking",
    icon: "/images/icon-chefs-table.jpg",
    rating: 4.9,
  },
  {
    name: "Plant Whisperer",
    description: "AI garden care",
    icon: "/images/plant-whisperer.jpg",
    rating: 4.6,
  },
  {
    name: "Quest Companion",
    description: "Tabletop gaming",
    icon: "/images/icon-quest-companion.jpg",
    rating: 4.7,
  },
  {
    name: "Story Time",
    description: "Interactive stories",
    icon: "/images/story-time.jpg",
    rating: 4.8,
  },
];

export default function StaffPicksPage() {
  return (
    <MobileShell>
      <StatusBar />
      <BackNav title="Staff Picks" />

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="flex flex-col gap-2.5 md:grid md:grid-cols-2 lg:flex lg:flex-col">
          {staffPicks.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 rounded-md border border-border-subtle bg-card-bg p-3.5"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="h-[44px] w-[44px] rounded-sm object-cover"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[14px] font-semibold text-text-primary">
                  {skill.name}
                </span>
                <span className="text-[12px] text-text-secondary">
                  {skill.description}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-accent-warm text-accent-warm" />
                <span className="text-[12px] font-medium text-text-secondary">
                  {skill.rating}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
