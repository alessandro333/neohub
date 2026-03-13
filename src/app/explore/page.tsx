/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Star } from "lucide-react";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { TabBar } from "@/components/home/tab-bar";
import { SkillCard } from "@/components/home/skill-card";

const categories = [
  { name: "Kitchen", skills: 24, image: "/images/cat-kitchen.jpg" },
  { name: "Companion", skills: 18, image: "/images/cat-companion.jpg" },
  { name: "Garden", skills: 15, image: "/images/cat-garden.jpg" },
  { name: "Wellness", skills: 12, image: "/images/cat-wellness.jpg" },
  { name: "Work", skills: 20, image: "/images/cat-work.jpg" },
  { name: "Play", skills: 16, image: "/images/cat-play.jpg" },
  { name: "Pet Care", skills: 9, image: "/images/cat-petcare.jpg" },
  { name: "Elder Care", skills: 11, image: "/images/cat-eldercare.jpg" },
  { name: "Education", skills: 14, image: "/images/cat-education.jpg" },
  { name: "Security", skills: 8, image: "/images/cat-security.jpg" },
];

const newSkills = [
  { name: "Laundry Pro", image: "/images/chefs-helper.jpg", tag: "Home" },
  { name: "Storytime", image: "/images/story-time.jpg", tag: "Kids" },
  { name: "Plant Whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden" },
];

const staffPicks = [
  {
    name: "Morning Routine",
    description: "Start your day with guided wellness habits",
    icon: "/images/icon-morning-routine.jpg",
    rating: 4.8,
  },
  {
    name: "Yoga Coach",
    description: "Personalized yoga sessions for every level",
    icon: "/images/yoga-coach.jpg",
    rating: 4.6,
  },
];

const allSkills: Record<string, { name: string; image: string; tag: string; tagColor: string; rating: number; price: string; href?: string }[]> = {
  Kitchen: [
    { name: "Chef's Table", image: "/images/skill-chefs-table-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "From $0", href: "/skill/chefs-table" },
    { name: "Chef's Helper", image: "/images/chefs-helper.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "Free", href: "/skill/chefs-helper" },
    { name: "Morning Routine", image: "/images/morning-routine.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "Free" },
  ],
  Companion: [
    { name: "Quest Companion", image: "/images/skill-quest-companion-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "Free", href: "/skill/quest-companion" },
    { name: "Story Time", image: "/images/story-time.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "Free", href: "/skill/story-time" },
  ],
  Garden: [
    { name: "Plant Whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "$2.99/mo", href: "/skill/plant-whisperer" },
    { name: "Garden Guide", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.5, price: "$8.99" },
  ],
  Wellness: [
    { name: "Yoga Coach", image: "/images/yoga-coach.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo", href: "/skill/yoga-coach" },
    { name: "Morning Routine", image: "/images/morning-routine.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "Free" },
  ],
};

const subCategoryPills = ["All", "Popular", "New", "Free"];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activePill, setActivePill] = useState("All");

  return (
    <MobileShell>
      <StatusBar />

      {activeCategory ? (
        <>
          {/* Category header */}
          <div className="flex items-center gap-3 px-5 pb-2 pt-1">
            <button
              onClick={() => {
                setActiveCategory(null);
                setActivePill("All");
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
            >
              <ArrowLeft className="h-5 w-5 text-text-primary" />
            </button>
            <h1 className="text-[22px] font-bold text-text-primary">{activeCategory}</h1>
          </div>

          {/* Sub-category pills */}
          <div className="-mx-0 flex gap-2 overflow-x-auto px-5 pb-4 pt-1">
            {subCategoryPills.map((pill) => (
              <button
                key={pill}
                onClick={() => setActivePill(pill)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium ${
                  activePill === pill
                    ? "bg-text-primary text-white"
                    : "bg-pill-bg text-text-secondary"
                }`}
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Filtered skills grid */}
          <div className="flex-1 overflow-y-auto px-5 pb-6">
            {allSkills[activeCategory] ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2">
                {allSkills[activeCategory].map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-16">
                <span className="text-[15px] font-medium text-text-secondary">No skills yet</span>
                <span className="text-[13px] text-text-tertiary">Check back soon for new additions</span>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* Nav bar */}
          <div className="flex items-center justify-between px-5 pb-2 pt-1">
            <h1 className="text-[22px] font-bold text-text-primary">Explore</h1>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg">
              <Search className="h-5 w-5 text-text-primary" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col gap-6 px-5 pb-6 pt-2">
              {/* Browse Categories */}
              <div className="flex flex-col gap-2.5">
                <h3 className="text-[16px] font-semibold text-text-primary">
                  Browse Categories
                </h3>
                <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setActiveCategory(cat.name)}
                      className="relative h-[100px] overflow-hidden rounded-md text-left"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, rgba(0,0,0,0.53), transparent)",
                        }}
                      />
                      <span
                        className="absolute text-[15px] font-bold text-white"
                        style={{ left: 12, bottom: 32 }}
                      >
                        {cat.name}
                      </span>
                      <span
                        className="absolute text-[11px] text-white/80"
                        style={{ left: 12, bottom: 16 }}
                      >
                        {cat.skills} skills
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* New & Noteworthy */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-semibold text-text-primary">
                    New &amp; Noteworthy
                  </h3>
                  <Link href="/explore/new-noteworthy" className="text-[13px] text-accent-warm">
                    See all
                  </Link>
                </div>
                <div className="-mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:flex lg:-mx-5 lg:overflow-x-auto lg:px-5">
                  {newSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex w-[140px] shrink-0 flex-col gap-1.5 md:w-auto lg:w-[140px]"
                    >
                      <img
                        src={skill.image}
                        alt={skill.name}
                        className="h-[80px] w-full rounded-lg object-cover"
                      />
                      <span className="text-[13px] font-semibold text-text-primary">
                        {skill.name}
                      </span>
                      <span className="text-[11px] text-text-tertiary">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff Picks */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-semibold text-text-primary">
                    Staff Picks
                  </h3>
                  <Link href="/explore/staff-picks" className="text-[13px] text-accent-warm">
                    See all
                  </Link>
                </div>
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
            </div>
          </div>
        </>
      )}

      {/* Tab Bar */}
      <div className="shrink-0">
        <TabBar />
      </div>
    </MobileShell>
  );
}
