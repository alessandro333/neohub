"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PuzzleMasterPage() {
  return (
    <SkillDetailPage
      title="Puzzle Master"
      subtitle="Crosswords, sudoku, and brain teasers on demand"
      rating={4.7}
      reviewCount="1,345"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Brain Training", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-puzzle-master-hero.jpg"
      aboutText="Puzzle Master generates an endless supply of brain teasers tailored to your skill level. From crosswords and sudoku to logic puzzles, word games, and spatial reasoning challenges — NEO creates fresh content daily and tracks your cognitive performance across puzzle types. It identifies your strengths and weaknesses and designs custom training regimens to sharpen the areas where you struggle most."
      learnsChips={[
        "Puzzle generation",
        "Difficulty adaptation",
        "Cognitive tracking",
        "Streak rewards",
        "Category training",
        "Daily challenges",
      ]}
      pricing={[
        { label: "Casual", price: "Free", description: "Daily puzzle" },
        {
          label: "Sharp",
          price: "$2.99/mo",
          description: "Unlimited + analytics",
          popular: true,
        },
        {
          label: "Genius",
          price: "$5.99/mo",
          description: "Custom training programs",
        },
      ]}
      reviews={[
        {
          name: "Grace L.",
          avatar: "",
          rating: 5,
          date: "2 days ago",
          text: "I replaced my morning social media scroll with the daily puzzle challenge and I feel sharper by 9am. The cognitive tracking showed my logic skills improving steadily over three months. The streak rewards keep me motivated — currently on day 47.",
          initials: "GL",
          avatarColor: "#9BB09A",
        },
        {
          name: "Robert K.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "The difficulty adaptation is spot on. Sudoku puzzles are exactly at my edge — challenging enough to be engaging but not frustrating. The custom training identified that my spatial reasoning was weak and designed exercises that genuinely helped.",
          initials: "RK",
          avatarColor: "#7B8FA1",
        },
        {
          name: "Diane W.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "My retired parents are obsessed with this skill. The crosswords are fresh every day and the word games keep their minds active. Dad's on a 90-day streak and brags about it to everyone. The variety across puzzle types keeps things from getting stale.",
          initials: "DW",
          avatarColor: "#C4956A",
        },
      ]}
    />
  );
}
