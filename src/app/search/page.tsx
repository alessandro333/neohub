/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Search, Clock } from "lucide-react";
import { MobileShell } from "@/components/shared/mobile-shell";
import { StatusBar } from "@/components/shared/status-bar";
import { BackNav } from "@/components/shared/back-nav";
import { SkillCard } from "@/components/home/skill-card";

const trendingChips = ["Cooking", "Meditation", "Garden", "Kids", "Security"];

const recentSearches = ["Morning routines", "Kitchen skills", "Pet care"];

const allSkills = [
  { name: "Chef's Helper", href: "/skill/chefs-helper", image: "/images/chefs-helper.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "Free" },
  { name: "Yoga Coach", href: "/skill/yoga-coach", image: "/images/yoga-coach.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo" },
  { name: "Plant Whisperer", href: "/skill/plant-whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "$2.99/mo" },
  { name: "Story Time", href: "/skill/story-time", image: "/images/story-time.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "Free" },
  { name: "Chef's Table", href: "/skill/chefs-table", image: "/images/skill-chefs-table-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "from $0" },
  { name: "Quest Companion", href: "/skill/quest-companion", image: "/images/skill-quest-companion-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "Free" },
  { name: "Morning Routine", image: "/images/morning-routine.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "Free" },
  { name: "Garden Guide", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.5, price: "$8.99" },
];

export default function SearchPage() {
  const [search, setSearch] = useState("");

  const trimmed = search.trim();
  const hasQuery = trimmed.length > 0;

  const filteredSkills = hasQuery
    ? allSkills.filter((s) => s.name.toLowerCase().includes(trimmed.toLowerCase()))
    : [];

  return (
    <MobileShell>
      <StatusBar />
      <BackNav />

      {/* Scrollable content */}
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6">
        {/* Search input */}
        <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-card-bg p-3">
          <Search className="h-5 w-5 shrink-0 text-text-tertiary" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills..."
            className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-tertiary"
          />
        </div>

        {!hasQuery ? (
          <>
            {/* Trending Searches */}
            <div className="flex flex-col gap-3">
              <h2 className="text-[14px] font-semibold text-text-primary">
                Trending Searches
              </h2>
              <div className="flex flex-wrap gap-2">
                {trendingChips.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setSearch(chip)}
                    className="rounded-full bg-pill-bg px-4 py-2 text-xs font-medium text-text-primary"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            <div className="flex flex-col gap-1">
              <h2 className="text-[14px] font-semibold text-text-primary">
                Recent
              </h2>
              {recentSearches.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 py-2 text-sm text-text-secondary"
                >
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </>
        ) : filteredSkills.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2">
            {filteredSkills.map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                image={skill.image}
                tag={skill.tag}
                tagColor={skill.tagColor}
                rating={skill.rating}
                price={skill.price}
                href={skill.href}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-sm text-text-secondary">No results found</p>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
