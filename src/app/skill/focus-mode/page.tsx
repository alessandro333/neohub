"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function FocusModePage() {
  return (
    <SkillDetailPage
      title="Focus Mode"
      subtitle="Eliminate distractions and enter deep concentration"
      rating={4.8}
      reviewCount="2,345"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Productivity", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-focus-mode-hero.jpg"
      aboutText="Focus Mode transforms NEO into a distraction-eliminating guardian for your attention. It silences non-urgent notifications, creates ambient soundscapes optimized for concentration, tracks your focus sessions with analytics, and learns your peak productivity hours. When you're in the zone, NEO protects that state fiercely — holding calls, dimming lights, and only interrupting for true emergencies."
      learnsChips={[
        "Distraction blocking",
        "Focus analytics",
        "Ambient soundscapes",
        "Peak hour detection",
        "Break scheduling",
        "Environment control",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "Timer + sounds" },
        {
          label: "Pro",
          price: "$4.99/mo",
          description: "Full analytics + automation",
          popular: true,
        },
        {
          label: "Team",
          price: "$8.99/mo",
          description: "Calendar sync + team status",
        },
      ]}
      reviews={[
        {
          name: "Marcus W.",
          avatar: "",
          rating: 5,
          date: "2 days ago",
          text: "I went from 2 hours of deep work a day to nearly 5. The ambient soundscapes are incredible — the rain + lo-fi combo is my secret weapon. My manager noticed the productivity spike within a week.",
          initials: "MW",
          avatarColor: "#C4956A",
        },
        {
          name: "Priya K.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "The peak hour detection is spot on. It figured out I'm sharpest between 9-11am and now blocks that time automatically. Only wish it integrated with more calendar apps.",
          initials: "PK",
          avatarColor: "#9BB09A",
        },
        {
          name: "Daniel S.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "As someone with ADHD, this skill has been life-changing. The break scheduling keeps me from burning out and the distraction blocking is aggressive in the best way. Worth every penny of Pro.",
          initials: "DS",
          avatarColor: "#7B8FA1",
        },
      ]}
    />
  );
}
