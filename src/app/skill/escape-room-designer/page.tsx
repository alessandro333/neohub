"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function EscapeRoomDesignerPage() {
  return (
    <SkillDetailPage
      title="Escape Room Designer"
      subtitle="Generate infinite puzzle rooms in your own home"
      rating={4.8}
      reviewCount="654"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Puzzle", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-escape-room-designer-hero.jpg"
      aboutText="Escape Room Designer creates custom puzzle experiences using objects already in your home. NEO generates a themed storyline, hides clues, manages a countdown timer, and provides hints when you're stuck — all using your actual rooms and belongings. Perfect for date nights, birthday parties, or family weekends. Each experience is unique and never repeats. Difficulty ranges from 'casual fun' to 'genuinely diabolical.'"
      learnsChips={[
        "Puzzle generation",
        "Room mapping",
        "Hint system",
        "Timer management",
        "Story theming",
        "Difficulty scaling",
      ]}
      pricing={[
        { label: "Casual", price: "Free", description: "1 room/month" },
        {
          label: "Enthusiast",
          price: "$4.99/mo",
          description: "Unlimited rooms",
          popular: true,
        },
        {
          label: "Master",
          price: "$8.99/mo",
          description: "Multi-room campaigns + props list",
        },
      ]}
      reviews={[
        {
          name: "Alex & Jordan",
          avatar: "",
          rating: 5,
          date: "3 days ago",
          text: "We used this for date night and it was the most fun we've had at home in months. NEO turned our apartment into a 1920s detective mystery using stuff we already owned. The hint system is perfectly paced — challenging but never frustrating.",
          initials: "AJ",
          avatarColor: "#9BB09A",
        },
        {
          name: "Patricia G.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "Set this up for my son's 10th birthday party and the kids were absolutely captivated for two hours. The pirate treasure theme was creative and age-appropriate. NEO even adjusted difficulty when it sensed they were getting stuck. Parents were impressed.",
          initials: "PG",
          avatarColor: "#C4956A",
        },
        {
          name: "Derek M.",
          avatar: "",
          rating: 4,
          date: "1 month ago",
          text: "The 'genuinely diabolical' difficulty is no joke. My escape room enthusiast friends took the full 60 minutes and barely made it. The multi-room campaigns on Master tier add an ongoing narrative that keeps us coming back. Fantastic creativity.",
          initials: "DM",
          avatarColor: "#7B8FA1",
        },
      ]}
    />
  );
}
