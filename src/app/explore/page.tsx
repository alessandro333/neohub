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
  { name: "Kitchen", skills: 8, image: "/images/cat-kitchen.jpg" },
  { name: "Companion", skills: 10, image: "/images/cat-companion.jpg" },
  { name: "Garden", skills: 8, image: "/images/cat-garden.jpg" },
  { name: "Wellness", skills: 8, image: "/images/cat-wellness.jpg" },
  { name: "Work", skills: 8, image: "/images/cat-work.jpg" },
  { name: "Play", skills: 8, image: "/images/cat-play.jpg" },
  { name: "Pet Care", skills: 8, image: "/images/cat-petcare.jpg" },
  { name: "Elder Care", skills: 8, image: "/images/cat-eldercare.jpg" },
  { name: "Education", skills: 8, image: "/images/cat-education.jpg" },
  { name: "Security", skills: 6, image: "/images/cat-security.jpg" },
];

const newSkills = [
  { name: "Mrs. Doubtfire Mode", image: "/images/skill-mrs-doubtfire-mode-hero.jpg", tag: "Companion" },
  { name: "Deep Work Guardian", image: "/images/skill-deep-work-guardian-hero.jpg", tag: "Work" },
  { name: "Indoor Jungle", image: "/images/skill-indoor-jungle-hero.jpg", tag: "Garden" },
  { name: "Escape Room Designer", image: "/images/skill-escape-room-designer-hero.jpg", tag: "Play" },
];

const staffPicks = [
  {
    name: "Mrs. Doubtfire Mode",
    description: "Warm nurturing household manager",
    icon: "/images/skill-mrs-doubtfire-mode-hero.jpg",
    rating: 4.9,
  },
  {
    name: "Therapist's Assistant",
    description: "Reflective listening & mood tracking",
    icon: "/images/skill-therapist-assistant-hero.jpg",
    rating: 4.9,
  },
  {
    name: "Baking & Pastry",
    description: "Precision baking with foolproof results",
    icon: "/images/skill-baking-pastry-hero.jpg",
    rating: 4.9,
  },
];

type SkillEntry = { name: string; image: string; tag: string; tagColor: string; rating: number; price: string; href?: string };

const allSkills: Record<string, SkillEntry[]> = {
  Kitchen: [
    { name: "Chef's Table", image: "/images/skill-chefs-table-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "From $0", href: "/skill/chefs-table" },
    { name: "Barista Pro", image: "/images/skill-barista-pro-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$3.99/mo", href: "/skill/barista-pro" },
    { name: "Meal Prep Master", image: "/images/skill-meal-prep-master-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.7, price: "$4.99/mo", href: "/skill/meal-prep-master" },
    { name: "Sommelier", image: "/images/skill-sommelier-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.6, price: "$5.99/mo", href: "/skill/sommelier" },
    { name: "Baking & Pastry", image: "/images/skill-baking-pastry-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.9, price: "$4.99/mo", href: "/skill/baking-pastry" },
    { name: "Knife Skills Coach", image: "/images/skill-knife-skills-coach-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.5, price: "Free", href: "/skill/knife-skills-coach" },
    { name: "Dietary Coach", image: "/images/skill-dietary-coach-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.7, price: "$5.99/mo", href: "/skill/dietary-coach" },
    { name: "World Cuisines", image: "/images/skill-world-cuisines-hero.jpg", tag: "Kitchen", tagColor: "#E8D5C0", rating: 4.8, price: "$4.99/mo", href: "/skill/world-cuisines" },
  ],
  Companion: [
    { name: "Quest Companion", image: "/images/skill-quest-companion-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.7, price: "Free", href: "/skill/quest-companion" },
    { name: "Mrs. Doubtfire Mode", image: "/images/skill-mrs-doubtfire-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$6.99/mo", href: "/skill/mrs-doubtfire-mode" },
    { name: "Boyfriend Mode", image: "/images/skill-boyfriend-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo", href: "/skill/boyfriend-mode" },
    { name: "Girlfriend Mode", image: "/images/skill-girlfriend-mode-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo", href: "/skill/girlfriend-mode" },
    { name: "Life Coach", image: "/images/skill-life-coach-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.7, price: "$6.99/mo", href: "/skill/life-coach" },
    { name: "Debate Partner", image: "/images/skill-debate-partner-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.6, price: "Free", href: "/skill/debate-partner" },
    { name: "Language Tutor", image: "/images/skill-language-tutor-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.8, price: "$6.99/mo", href: "/skill/language-tutor" },
    { name: "Book Club Partner", image: "/images/skill-book-club-partner-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.5, price: "Free", href: "/skill/book-club-partner" },
    { name: "Meditation Guide", image: "/images/skill-meditation-guide-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.7, price: "$4.99/mo", href: "/skill/meditation-guide" },
    { name: "Therapist's Assistant", image: "/images/skill-therapist-assistant-hero.jpg", tag: "Companion", tagColor: "#D5DFCE", rating: 4.9, price: "$7.99/mo", href: "/skill/therapist-assistant" },
  ],
  Garden: [
    { name: "Plant Whisperer", image: "/images/plant-whisperer.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "$2.99/mo", href: "/skill/plant-whisperer" },
    { name: "Seasonal Planner", image: "/images/skill-seasonal-planner-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.7, price: "$3.99/mo", href: "/skill/seasonal-planner" },
    { name: "Pest Detective", image: "/images/skill-pest-detective-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.6, price: "Free", href: "/skill/pest-detective" },
    { name: "Herb Garden Pro", image: "/images/skill-herb-garden-pro-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.8, price: "$3.99/mo", href: "/skill/herb-garden-pro" },
    { name: "Composting Guide", image: "/images/skill-composting-guide-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.5, price: "Free", href: "/skill/composting-guide" },
    { name: "Landscape Designer", image: "/images/skill-landscape-designer-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.7, price: "$6.99/mo", href: "/skill/landscape-designer" },
    { name: "Indoor Jungle", image: "/images/skill-indoor-jungle-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.8, price: "$3.99/mo", href: "/skill/indoor-jungle" },
    { name: "Vegetable Farmer", image: "/images/skill-vegetable-farmer-hero.jpg", tag: "Garden", tagColor: "#C8D9C4", rating: 4.7, price: "$4.99/mo", href: "/skill/vegetable-farmer" },
  ],
  Wellness: [
    { name: "Yoga Coach", image: "/images/yoga-coach.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo", href: "/skill/yoga-coach" },
    { name: "Personal Trainer", image: "/images/skill-personal-trainer-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo", href: "/skill/personal-trainer" },
    { name: "Sleep Coach", image: "/images/skill-sleep-coach-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$4.99/mo", href: "/skill/sleep-coach" },
    { name: "Nutrition Tracker", image: "/images/skill-nutrition-tracker-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.6, price: "$4.99/mo", href: "/skill/nutrition-tracker" },
    { name: "Breathing & Mindfulness", image: "/images/skill-breathing-mindfulness-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "Free", href: "/skill/breathing-mindfulness" },
    { name: "Physical Therapy Asst.", image: "/images/skill-physical-therapy-assistant-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.7, price: "$6.99/mo", href: "/skill/physical-therapy-assistant" },
    { name: "Posture Coach", image: "/images/skill-posture-coach-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.5, price: "Free", href: "/skill/posture-coach" },
    { name: "Mental Health Check-in", image: "/images/skill-mental-health-checkin-hero.jpg", tag: "Wellness", tagColor: "#D4DFE8", rating: 4.8, price: "$5.99/mo", href: "/skill/mental-health-checkin" },
  ],
  Work: [
    { name: "Focus Mode", image: "/images/skill-focus-mode-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$4.99/mo", href: "/skill/focus-mode" },
    { name: "Meeting Prep Assistant", image: "/images/skill-meeting-prep-assistant-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.7, price: "$6.99/mo", href: "/skill/meeting-prep-assistant" },
    { name: "Email Manager", image: "/images/skill-email-manager-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.6, price: "$5.99/mo", href: "/skill/email-manager" },
    { name: "Research Assistant", image: "/images/skill-research-assistant-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.8, price: "$7.99/mo", href: "/skill/research-assistant" },
    { name: "Whiteboard Facilitator", image: "/images/skill-whiteboard-facilitator-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.5, price: "Free", href: "/skill/whiteboard-facilitator" },
    { name: "Pomodoro Coach", image: "/images/skill-pomodoro-coach-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.6, price: "Free", href: "/skill/pomodoro-coach" },
    { name: "Home Office Manager", image: "/images/skill-home-office-manager-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.7, price: "$4.99/mo", href: "/skill/home-office-manager" },
    { name: "Deep Work Guardian", image: "/images/skill-deep-work-guardian-hero.jpg", tag: "Work", tagColor: "#DDD8CE", rating: 4.9, price: "$5.99/mo", href: "/skill/deep-work-guardian" },
  ],
  Play: [
    { name: "Quest Companion", image: "/images/skill-quest-companion-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "Free", href: "/skill/quest-companion" },
    { name: "Chess Grandmaster", image: "/images/skill-chess-grandmaster-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$3.99/mo", href: "/skill/chess-grandmaster" },
    { name: "Trivia Host", image: "/images/skill-trivia-host-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "Free", href: "/skill/trivia-host" },
    { name: "Movie Night Curator", image: "/images/skill-movie-night-curator-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.6, price: "$2.99/mo", href: "/skill/movie-night-curator" },
    { name: "Karaoke Partner", image: "/images/skill-karaoke-partner-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "$4.99/mo", href: "/skill/karaoke-partner" },
    { name: "Escape Room Designer", image: "/images/skill-escape-room-designer-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.8, price: "$4.99/mo", href: "/skill/escape-room-designer" },
    { name: "Sports Commentator", image: "/images/skill-sports-commentator-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.5, price: "Free", href: "/skill/sports-commentator" },
    { name: "Puzzle Master", image: "/images/skill-puzzle-master-hero.jpg", tag: "Play", tagColor: "#DDD0E0", rating: 4.7, price: "$2.99/mo", href: "/skill/puzzle-master" },
  ],
  "Pet Care": [
    { name: "Dog Trainer", image: "/images/skill-dog-trainer-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.8, price: "$4.99/mo", href: "/skill/dog-trainer" },
    { name: "Cat Whisperer", image: "/images/skill-cat-whisperer-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.7, price: "$3.99/mo", href: "/skill/cat-whisperer" },
    { name: "Feeding Scheduler", image: "/images/skill-feeding-scheduler-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.6, price: "Free", href: "/skill/feeding-scheduler" },
    { name: "Vet Symptom Checker", image: "/images/skill-vet-symptom-checker-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.8, price: "$5.99/mo", href: "/skill/vet-symptom-checker" },
    { name: "Grooming Assistant", image: "/images/skill-grooming-assistant-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.5, price: "Free", href: "/skill/grooming-assistant" },
    { name: "Pet Exercise Coach", image: "/images/skill-pet-exercise-coach-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.6, price: "$3.99/mo", href: "/skill/pet-exercise-coach" },
    { name: "Puppy Socializer", image: "/images/skill-puppy-socializer-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.9, price: "$4.99/mo", href: "/skill/puppy-socializer" },
    { name: "Exotic Pet Guide", image: "/images/skill-exotic-pet-guide-hero.jpg", tag: "Pet Care", tagColor: "#D5DFCE", rating: 4.6, price: "$4.99/mo", href: "/skill/exotic-pet-guide" },
  ],
  "Elder Care": [
    { name: "Medication Reminder", image: "/images/skill-medication-reminder-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.9, price: "$5.99/mo", href: "/skill/medication-reminder" },
    { name: "Mobility Assistant", image: "/images/skill-mobility-assistant-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.7, price: "$6.99/mo", href: "/skill/mobility-assistant" },
    { name: "Memory Games Coach", image: "/images/skill-memory-games-coach-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.8, price: "Free", href: "/skill/memory-games-coach" },
    { name: "Daily Check-in", image: "/images/skill-daily-checkin-companion-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.9, price: "$6.99/mo", href: "/skill/daily-checkin-companion" },
    { name: "Fall Prevention Guide", image: "/images/skill-fall-prevention-guide-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.8, price: "$5.99/mo", href: "/skill/fall-prevention-guide" },
    { name: "Family Bridge", image: "/images/skill-family-communication-bridge-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.7, price: "$4.99/mo", href: "/skill/family-communication-bridge" },
    { name: "Cognitive Trainer", image: "/images/skill-cognitive-exercise-trainer-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.7, price: "$6.99/mo", href: "/skill/cognitive-exercise-trainer" },
    { name: "Comfort Companion", image: "/images/skill-comfort-companion-hero.jpg", tag: "Elder Care", tagColor: "#E8D5C0", rating: 4.9, price: "$5.99/mo", href: "/skill/comfort-companion" },
  ],
  Education: [
    { name: "Homework Helper", image: "/images/skill-homework-helper-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.8, price: "$6.99/mo", href: "/skill/homework-helper" },
    { name: "STEM Tutor", image: "/images/skill-stem-tutor-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.7, price: "$5.99/mo", href: "/skill/stem-tutor" },
    { name: "Reading Coach", image: "/images/skill-reading-coach-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.9, price: "$4.99/mo", href: "/skill/reading-coach" },
    { name: "History Storyteller", image: "/images/skill-history-storyteller-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.8, price: "Free", href: "/skill/history-storyteller" },
    { name: "Science Lab Assistant", image: "/images/skill-science-lab-assistant-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.7, price: "$3.99/mo", href: "/skill/science-lab-assistant" },
    { name: "Music Theory Teacher", image: "/images/skill-music-theory-teacher-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.6, price: "$4.99/mo", href: "/skill/music-theory-teacher" },
    { name: "Art History Guide", image: "/images/skill-art-history-guide-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.7, price: "Free", href: "/skill/art-history-guide" },
    { name: "Test Prep Coach", image: "/images/skill-test-prep-coach-hero.jpg", tag: "Education", tagColor: "#D4DFE8", rating: 4.8, price: "$7.99/mo", href: "/skill/test-prep-coach" },
  ],
  Security: [
    { name: "Night Watch", image: "/images/skill-night-watch-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.8, price: "$5.99/mo", href: "/skill/night-watch" },
    { name: "Package Monitor", image: "/images/skill-package-monitor-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.6, price: "$3.99/mo", href: "/skill/package-monitor" },
    { name: "Visitor Greeter", image: "/images/skill-visitor-greeter-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.7, price: "$4.99/mo", href: "/skill/visitor-greeter" },
    { name: "Emergency Response", image: "/images/skill-emergency-response-guide-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.9, price: "Free", href: "/skill/emergency-response-guide" },
    { name: "Home Audit Assistant", image: "/images/skill-home-audit-assistant-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.5, price: "$4.99/mo", href: "/skill/home-audit-assistant" },
    { name: "Neighborhood Watch", image: "/images/skill-neighborhood-watch-reporter-hero.jpg", tag: "Security", tagColor: "#DDD8CE", rating: 4.4, price: "$2.99/mo", href: "/skill/neighborhood-watch-reporter" },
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
