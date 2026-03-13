"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function TriviaHostPage() {
  return (
    <SkillDetailPage
      title="Trivia Host"
      subtitle="Endless quiz nights with friends or solo"
      rating={4.7}
      reviewCount="1,234"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Social", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-trivia-host-hero.jpg"
      installLabel="Install — Free"
      aboutText="Trivia Host transforms your living room into a game show set. NEO generates fresh questions across dozens of categories, keeps score, delivers dramatic pauses and reveals, and adapts difficulty so everyone stays competitive. Solo mode tests your knowledge with daily challenges and tracks your expertise across topics. The perfect skill for dinner parties, family nights, or beating your own record."
      learnsChips={[
        "Question generation",
        "Score keeping",
        "Category customization",
        "Difficulty scaling",
        "Daily challenges",
        "Party mode",
      ]}
      reviews={[
        {
          name: "Ben T.",
          avatar: "",
          rating: 5,
          date: "2 days ago",
          text: "We host dinner parties every other week and this skill has become the highlight. NEO's dramatic reveals are hilarious — it builds tension like a real game show host. Our friends literally ask 'is trivia night happening?' before RSVPing.",
          initials: "BT",
          avatarColor: "#8B7B6B",
        },
        {
          name: "Maya S.",
          avatar: "",
          rating: 5,
          date: "1 week ago",
          text: "The difficulty scaling is genius. My trivia-obsessed uncle and my 12-year-old nephew both stay competitive because NEO adjusts per player. Nobody feels left out and nobody feels bored. Perfect family game night tool.",
          initials: "MS",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Carlos R.",
          avatar: "",
          rating: 4,
          date: "3 weeks ago",
          text: "The daily solo challenges are surprisingly addictive. I've been tracking my science knowledge and it's genuinely improving. Love the category customization — we do a 'movies of the 90s' round every time. Would like more visual questions though.",
          initials: "CR",
          avatarColor: "#C4956A",
        },
      ]}
    />
  );
}
