"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function SportsCommentatorPage() {
  return (
    <SkillDetailPage
      title="Sports Commentator"
      subtitle="Live play-by-play for your game watching"
      rating={4.5}
      reviewCount="543"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Sports", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-sports-commentator-hero.jpg"
      installLabel="Install — Free"
      aboutText="Sports Commentator gives NEO the voice and knowledge of a seasoned broadcaster. It provides real-time stats, historical context, and color commentary during live games. Watching solo? NEO fills the room with the energy of a sports bar. Watching with friends? It settles debates with instant fact-checks and generates halftime trivia. Covers all major sports with customizable commentary styles."
      learnsChips={[
        "Live stats",
        "Historical context",
        "Rule explanations",
        "Fact-checking",
        "Highlight tagging",
        "Fantasy integration",
      ]}
      reviews={[
        {
          name: "Marcus T.",
          avatar: "",
          rating: 5,
          date: "5 days ago",
          text: "Watching basketball alone used to feel flat. Now NEO drops stats and historical comparisons that make every play more interesting. When LeBron hit a clutch three, NEO instantly pulled up his career playoff stats. It's like having a knowledgeable friend on the couch.",
          initials: "MT",
          avatarColor: "#8B7B6B",
        },
        {
          name: "Steph K.",
          avatar: "",
          rating: 4,
          date: "2 weeks ago",
          text: "The fact-checking feature ended so many arguments during our Super Bowl party. Instant and accurate. The halftime trivia was a hit too. Only wish the soccer coverage was as deep as the NFL and NBA coverage.",
          initials: "SK",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Luis A.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "As someone who's newer to American football, the rule explanations are invaluable. NEO explains penalties and formations without being condescending. I finally understand why certain plays matter. The highlight tagging lets me rewatch key moments easily.",
          initials: "LA",
          avatarColor: "#C4956A",
        },
      ]}
    />
  );
}
