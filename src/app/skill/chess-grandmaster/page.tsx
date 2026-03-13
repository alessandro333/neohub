"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ChessGrandmasterPage() {
  return (
    <SkillDetailPage
      title="Chess Grandmaster"
      subtitle="Play, learn, and analyze at any level"
      rating={4.8}
      reviewCount="1,876"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Strategy", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-chess-grandmaster-hero.jpg"
      aboutText="Chess Grandmaster makes NEO a formidable opponent that scales perfectly to your skill level. Play casual games, solve puzzles, analyze your past games for blunders and brilliances, and study openings with interactive lessons. NEO explains its thinking in plain language, so you understand why a move is strong, not just that it is. From absolute beginner to tournament prep."
      learnsChips={[
        "Adaptive difficulty",
        "Game analysis",
        "Opening theory",
        "Endgame study",
        "Puzzle training",
        "Tournament prep",
      ]}
      pricing={[
        {
          label: "Pawn",
          price: "Free",
          description: "Play + basic puzzles",
        },
        {
          label: "Knight",
          price: "$3.99/mo",
          description: "Full analysis + lessons",
          popular: true,
        },
        {
          label: "Grandmaster",
          price: "$7.99/mo",
          description: "Tournament database + coaching",
        },
      ]}
      reviews={[
        {
          name: "Victor L.",
          avatar: "",
          rating: 5,
          date: "3 days ago",
          text: "I've been stuck at 1200 ELO for two years. After a month with this skill, I broke 1400. The game analysis explains exactly where I go wrong in plain English instead of cryptic engine notation. The opening lessons are structured perfectly.",
          initials: "VL",
          avatarColor: "#C4956A",
        },
        {
          name: "Hannah P.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "My kids and I play together every evening now. NEO scales beautifully — it's gentle with my 8-year-old and genuinely challenging for me. The puzzle training mode is addictive. Would love a tournament bracket feature for family game nights.",
          initials: "HP",
          avatarColor: "#9BB09A",
        },
        {
          name: "Omar J.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "The endgame study module is exceptional. I used to panic in rook endings and now I'm converting them confidently. NEO's explanations of why certain positions are winning is clearer than any chess book I've read.",
          initials: "OJ",
          avatarColor: "#7B8FA1",
        },
      ]}
    />
  );
}
