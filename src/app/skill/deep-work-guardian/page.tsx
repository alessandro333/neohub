"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function DeepWorkGuardianPage() {
  return (
    <SkillDetailPage
      title="Deep Work Guardian"
      subtitle="Protect your most valuable thinking time"
      rating={4.9}
      reviewCount="1,567"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Productivity", color: "#D4DFE8" },
        { label: "Wellness", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-deep-work-guardian-hero.jpg"
      aboutText="Inspired by Cal Newport's Deep Work philosophy, this skill transforms NEO into an uncompromising guardian of your cognitive peak hours. It blocks your calendar during deep work windows, creates pre-work rituals that prime your brain for concentration, monitors your cognitive load, and only allows interruptions that pass a strict urgency threshold. It even tracks the quality of your deep work output over time."
      learnsChips={[
        "Calendar blocking",
        "Cognitive priming",
        "Interruption filtering",
        "Output tracking",
        "Ritual design",
        "Recovery scheduling",
      ]}
      pricing={[
        { label: "Focused", price: "Free", description: "Calendar blocking" },
        {
          label: "Deep",
          price: "$5.99/mo",
          description: "Full guardian suite",
          popular: true,
        },
        {
          label: "Master",
          price: "$11.99/mo",
          description: "Team sync + analytics",
        },
      ]}
      reviews={[
        {
          name: "Dr. Alan F.",
          avatar: "",
          rating: 5,
          date: "2 days ago",
          text: "As a software architect, my deep work hours are when real progress happens. This skill blocked 14 unnecessary interruptions last week alone. The cognitive priming rituals — a specific playlist and a brief intention-setting prompt — actually get me into flow faster.",
          initials: "AF",
          avatarColor: "#8B7B6B",
        },
        {
          name: "Rachel G.",
          avatar: "",
          rating: 5,
          date: "1 week ago",
          text: "The urgency threshold is perfectly calibrated. My team knows that if they need me during deep work, it has to be truly important. NEO let through one genuine emergency in a month and held back dozens of things that could wait. Exactly right.",
          initials: "RG",
          avatarColor: "#9BB09A",
        },
        {
          name: "Kevin Z.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "The output tracking is what sets this apart. I can actually see that my deep work sessions on Tuesday mornings produce 3x more than Friday afternoons. Now I schedule my hardest problems accordingly. This skill pays for itself.",
          initials: "KZ",
          avatarColor: "#C4956A",
        },
      ]}
    />
  );
}
