/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Search, Clock } from "lucide-react";
import { MobileShell } from "@/components/shared/mobile-shell";
import { StatusBar } from "@/components/shared/status-bar";
import { BackNav } from "@/components/shared/back-nav";
import { SkillCard } from "@/components/home/skill-card";

const trendingChips = ["Companion", "Cooking", "Meditation", "Garden", "Work", "Security", "Elder Care"];

const recentSearches = ["Mrs. Doubtfire", "Sleep coaching", "Dog training", "Focus"];

const allSkills = [
  { name: "Chef's Table", href: "/skill/chefs-table", image: "/images/skill-chefs-table-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "From $0" },
  { name: "Barista Pro", href: "/skill/barista-pro", image: "/images/skill-barista-pro-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$3.99/mo" },
  { name: "Baking & Pastry", href: "/skill/baking-pastry", image: "/images/skill-baking-pastry-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "$4.99/mo" },
  { name: "Meal Prep Master", href: "/skill/meal-prep-master", image: "/images/skill-meal-prep-master-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.7, price: "$4.99/mo" },
  { name: "World Cuisines", href: "/skill/world-cuisines", image: "/images/skill-world-cuisines-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$4.99/mo" },
  { name: "Mrs. Doubtfire Mode", href: "/skill/mrs-doubtfire-mode", image: "/images/skill-mrs-doubtfire-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$6.99/mo" },
  { name: "Boyfriend Mode", href: "/skill/boyfriend-mode", image: "/images/skill-boyfriend-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo" },
  { name: "Girlfriend Mode", href: "/skill/girlfriend-mode", image: "/images/skill-girlfriend-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo" },
  { name: "Life Coach", href: "/skill/life-coach", image: "/images/skill-life-coach-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.7, price: "$6.99/mo" },
  { name: "Therapist's Assistant", href: "/skill/therapist-assistant", image: "/images/skill-therapist-assistant-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$7.99/mo" },
  { name: "Language Tutor", href: "/skill/language-tutor", image: "/images/skill-language-tutor-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$6.99/mo" },
  { name: "Yoga Coach", href: "/skill/yoga-coach", image: "/images/yoga-coach.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo" },
  { name: "Personal Trainer", href: "/skill/personal-trainer", image: "/images/skill-personal-trainer-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo" },
  { name: "Sleep Coach", href: "/skill/sleep-coach", image: "/images/skill-sleep-coach-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo" },
  { name: "Mental Health Check-in", href: "/skill/mental-health-checkin", image: "/images/skill-mental-health-checkin-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo" },
  { name: "Plant Whisperer", href: "/skill/plant-whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "$2.99/mo" },
  { name: "Indoor Jungle", href: "/skill/indoor-jungle", image: "/images/skill-indoor-jungle-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.8, price: "$3.99/mo" },
  { name: "Focus Mode", href: "/skill/focus-mode", image: "/images/skill-focus-mode-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$4.99/mo" },
  { name: "Deep Work Guardian", href: "/skill/deep-work-guardian", image: "/images/skill-deep-work-guardian-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.9, price: "$5.99/mo" },
  { name: "Research Assistant", href: "/skill/research-assistant", image: "/images/skill-research-assistant-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$7.99/mo" },
  { name: "Chess Grandmaster", href: "/skill/chess-grandmaster", image: "/images/skill-chess-grandmaster-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$3.99/mo" },
  { name: "Escape Room Designer", href: "/skill/escape-room-designer", image: "/images/skill-escape-room-designer-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$4.99/mo" },
  { name: "Dog Trainer", href: "/skill/dog-trainer", image: "/images/skill-dog-trainer-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.8, price: "$4.99/mo" },
  { name: "Vet Symptom Checker", href: "/skill/vet-symptom-checker", image: "/images/skill-vet-symptom-checker-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo" },
  { name: "Medication Reminder", href: "/skill/medication-reminder", image: "/images/skill-medication-reminder-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.9, price: "$5.99/mo" },
  { name: "Comfort Companion", href: "/skill/comfort-companion", image: "/images/skill-comfort-companion-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.9, price: "$5.99/mo" },
  { name: "Homework Helper", href: "/skill/homework-helper", image: "/images/skill-homework-helper-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.8, price: "$6.99/mo" },
  { name: "Test Prep Coach", href: "/skill/test-prep-coach", image: "/images/skill-test-prep-coach-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.8, price: "$7.99/mo" },
  { name: "Night Watch", href: "/skill/night-watch", image: "/images/skill-night-watch-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.8, price: "$5.99/mo" },
  { name: "Emergency Response", href: "/skill/emergency-response-guide", image: "/images/skill-emergency-response-guide-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.9, price: "Free" },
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
