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
  { icon: ChefHat, label: "Kitchen", active: true },
  { icon: Heart, label: "Companion", active: false },
  { icon: Flower2, label: "Garden", active: false },
  { icon: Gamepad2, label: "Play", active: false },
  { icon: Leaf, label: "Wellness", active: false },
  { icon: Briefcase, label: "Work", active: false },
];

const trendingSkills = [
  {
    name: "Chef's Helper",
    image: "/images/chefs-helper.jpg",
    tag: "Kitchen",
    tagColor: "#E8D5C0",
    rating: 4.9,
    price: "Free",
    href: "/skill/chefs-helper",
  },
  {
    name: "Yoga Coach",
    image: "/images/yoga-coach.jpg",
    tag: "Wellness",
    tagColor: "#D4DFE8",
    rating: 4.7,
    price: "$4.99/mo",
    href: "/skill/yoga-coach",
  },
  {
    name: "Plant Whisperer",
    image: "/images/plant-whisperer.jpg",
    tag: "Garden",
    tagColor: "#C8D9C4",
    rating: 4.6,
    price: "$2.99/mo",
    href: "/skill/plant-whisperer",
  },
  {
    name: "Story Time",
    image: "/images/story-time.jpg",
    tag: "Play",
    tagColor: "#DDD0E0",
    rating: 4.8,
    price: "Free",
    href: "/skill/story-time",
  },
];

export default function Home() {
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
                active={cat.active}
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
              {trendingSkills.map((skill) => (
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
