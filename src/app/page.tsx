"use client";

import { useState } from "react";
import { AppHeader } from "@/components/home/app-header";
import { FeaturedCard } from "@/components/home/featured-card";
import { CategoryPill } from "@/components/home/category-pill";
import { SkillCard } from "@/components/home/skill-card";
import { TabBar } from "@/components/home/tab-bar";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import {
  ChefHat,
  Heart,
  Flower2,
  Gamepad2,
  Leaf,
  Briefcase,
} from "lucide-react";

const categories = [
  { icon: ChefHat, label: "Kitchen" },
  { icon: Heart, label: "Companion" },
  { icon: Flower2, label: "Garden" },
  { icon: Gamepad2, label: "Play" },
  { icon: Leaf, label: "Wellness" },
  { icon: Briefcase, label: "Work" },
];

const skillsByCategory: Record<string, { name: string; image: string; tag: string; tagColor: string; rating: number; price: string; href: string }[]> = {
  Kitchen: [
    { name: "Chef's Table", image: "/images/skill-chefs-table-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "From $0", href: "/skill/chefs-table" },
    { name: "Barista Pro", image: "/images/skill-barista-pro-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$3.99/mo", href: "/skill/barista-pro" },
    { name: "Baking & Pastry", image: "/images/skill-baking-pastry-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "$4.99/mo", href: "/skill/baking-pastry" },
    { name: "World Cuisines", image: "/images/skill-world-cuisines-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$4.99/mo", href: "/skill/world-cuisines" },
  ],
  Companion: [
    { name: "Mrs. Doubtfire Mode", image: "/images/skill-mrs-doubtfire-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$6.99/mo", href: "/skill/mrs-doubtfire-mode" },
    { name: "Therapist's Assistant", image: "/images/skill-therapist-assistant-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$7.99/mo", href: "/skill/therapist-assistant" },
    { name: "Language Tutor", image: "/images/skill-language-tutor-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$6.99/mo", href: "/skill/language-tutor" },
    { name: "Life Coach", image: "/images/skill-life-coach-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.7, price: "$6.99/mo", href: "/skill/life-coach" },
  ],
  Garden: [
    { name: "Plant Whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "$2.99/mo", href: "/skill/plant-whisperer" },
    { name: "Indoor Jungle", image: "/images/skill-indoor-jungle-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.8, price: "$3.99/mo", href: "/skill/indoor-jungle" },
    { name: "Herb Garden Pro", image: "/images/skill-herb-garden-pro-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.8, price: "$3.99/mo", href: "/skill/herb-garden-pro" },
    { name: "Landscape Designer", image: "/images/skill-landscape-designer-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.7, price: "$6.99/mo", href: "/skill/landscape-designer" },
  ],
  Play: [
    { name: "Quest Companion", image: "/images/skill-quest-companion-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "Free", href: "/skill/quest-companion" },
    { name: "Chess Grandmaster", image: "/images/skill-chess-grandmaster-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$3.99/mo", href: "/skill/chess-grandmaster" },
    { name: "Escape Room Designer", image: "/images/skill-escape-room-designer-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$4.99/mo", href: "/skill/escape-room-designer" },
    { name: "Puzzle Master", image: "/images/skill-puzzle-master-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "$2.99/mo", href: "/skill/puzzle-master" },
  ],
  Wellness: [
    { name: "Yoga Coach", image: "/images/yoga-coach.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo", href: "/skill/yoga-coach" },
    { name: "Personal Trainer", image: "/images/skill-personal-trainer-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo", href: "/skill/personal-trainer" },
    { name: "Sleep Coach", image: "/images/skill-sleep-coach-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo", href: "/skill/sleep-coach" },
    { name: "Mental Health Check-in", image: "/images/skill-mental-health-checkin-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo", href: "/skill/mental-health-checkin" },
  ],
  Work: [
    { name: "Focus Mode", image: "/images/skill-focus-mode-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$4.99/mo", href: "/skill/focus-mode" },
    { name: "Deep Work Guardian", image: "/images/skill-deep-work-guardian-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.9, price: "$5.99/mo", href: "/skill/deep-work-guardian" },
    { name: "Research Assistant", image: "/images/skill-research-assistant-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$7.99/mo", href: "/skill/research-assistant" },
    { name: "Meeting Prep Assistant", image: "/images/skill-meeting-prep-assistant-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.7, price: "$6.99/mo", href: "/skill/meeting-prep-assistant" },
  ],
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Kitchen");

  const skills = skillsByCategory[activeCategory] ?? [];

  return (
    <MobileShell>
      <StatusBar />
      <AppHeader />

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-6 px-5 pb-6 pt-2">
          {/* Featured Card */}
          <FeaturedCard
            title="Morning Routine"
            description="Your NEO prepares coffee, reads the news, and opens the blinds - all before you wake up."
            image="/images/morning-routine.jpg"
            rating={4.8}
            price="Free"
            href="/skill/chefs-table"
          />

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <CategoryPill
                key={cat.label}
                icon={cat.icon}
                label={cat.label}
                active={cat.label === activeCategory}
                onClick={() => setActiveCategory(cat.label)}
              />
            ))}
          </div>

          {/* Trending Skills Section */}
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text-primary">
                Trending Skills
              </h2>
              <button className="text-[13px] font-medium text-accent-warm">
                See all
              </button>
            </div>

            {/* 2-column grid */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2">
              {skills.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <TabBar />
    </MobileShell>
  );
}
