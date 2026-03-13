"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function DebatePartnerPage() {
  return (
    <SkillDetailPage
      title="Debate Partner"
      subtitle="Sharpen your thinking against a worthy opponent"
      rating={4.6}
      reviewCount="543"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Education", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-debate-partner-hero.jpg"
      aboutText="Whether you're prepping for a class, testing a business pitch, or just love a good argument, Debate Partner gives NEO the ability to take any side of any issue and argue it persuasively. It adapts difficulty from casual dinner-table discussions to formal debate structures, spots logical fallacies in real-time, and helps you build stronger, more nuanced arguments."
      learnsChips={[
        "Argument structure",
        "Fallacy detection",
        "Counterpoint generation",
        "Rhetoric style",
        "Topic research",
        "Formal debate rules",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Nathan C.",
          avatar: "",
          initials: "NC",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "February 2026",
          text: "Used this to prep for my law school moot court and it destroyed my arguments in the best possible way. NEO found three logical gaps I completely missed. My professor said my final performance was the strongest she'd seen all semester.",
        },
        {
          name: "Olivia T.",
          avatar: "",
          initials: "OT",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "January 2026",
          text: "Really fun for casual use too. My husband and I had it moderate a debate about whether a hot dog is a sandwich. NEO took both sides at different points and we ended up learning about actual food taxonomy. The fallacy detection is humbling — apparently I straw-man way more than I thought.",
        },
        {
          name: "Vikram P.",
          avatar: "",
          initials: "VP",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "December 2025",
          text: "I pitch to investors regularly and Debate Partner has become my secret weapon. I run my deck through it and NEO pokes holes from every angle — financial, technical, market fit. If I can defend against NEO's questions, the actual pitch feels easy.",
        },
      ]}
    />
  );
}
