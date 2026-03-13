/* eslint-disable @next/next/no-img-element */
"use client";

import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { BackNav } from "@/components/shared/back-nav";
import { SkillCard } from "@/components/home/skill-card";

const newSkills = [
  {
    name: "Laundry Pro",
    image: "/images/chefs-helper.jpg",
    tag: "Home",
    tagColor: "#E8D5C0",
    rating: 4.4,
    price: "Free",
  },
  {
    name: "Storytime",
    image: "/images/story-time.jpg",
    tag: "Kids",
    tagColor: "#DDD0E0",
    rating: 4.8,
    price: "Free",
    href: "/skill/story-time",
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
    name: "Pet Groomer",
    image: "/images/cat-petcare.jpg",
    tag: "Pet Care",
    tagColor: "#D5DFCE",
    rating: 4.3,
    price: "$6.99",
  },
  {
    name: "Home Security",
    image: "/images/cat-security.jpg",
    tag: "Security",
    tagColor: "#DDD8CE",
    rating: 4.5,
    price: "$12.99/mo",
  },
  {
    name: "Elder Helper",
    image: "/images/cat-eldercare.jpg",
    tag: "Elder Care",
    tagColor: "#E8D5C0",
    rating: 4.2,
    price: "$9.99/mo",
  },
];

export default function NewNoteworthyPage() {
  return (
    <MobileShell>
      <StatusBar />
      <BackNav title="New & Noteworthy" />

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2">
          {newSkills.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
