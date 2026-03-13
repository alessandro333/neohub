"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function CompostingGuidePage() {
  return (
    <SkillDetailPage
      title="Composting Guide"
      subtitle="Turn kitchen scraps into garden gold"
      rating={4.5}
      reviewCount="412"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Sustainability", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-composting-guide-hero.jpg"
      aboutText="Composting Guide teaches NEO the science of decomposition so you don't have to. It tracks your green-to-brown ratio, monitors temperature and moisture levels, tells you when to turn the pile, and alerts you if something's off (too wet, too dry, wrong pH). From traditional bins to vermicomposting with worms, it turns your food waste into the richest soil amendment money can't buy."
      learnsChips={[
        "Green/brown ratio",
        "Temperature monitoring",
        "Turning schedule",
        "Troubleshooting",
        "Vermicomposting",
        "Finished compost testing",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Rachel Kim",
          avatar: "",
          initials: "RK",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "February 2026",
          text: "I was intimidated by composting until this skill walked me through every step. The green-to-brown ratio tracker made it so simple — I just scan what I'm adding and it tells me if I need more cardboard or more food scraps. My first batch was ready in eight weeks.",
        },
        {
          name: "Frank Bertolucci",
          avatar: "",
          initials: "FB",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "January 2026",
          text: "The troubleshooting feature saved my pile when it started smelling. Turns out I had way too many greens and not enough airflow. NEO suggested adding shredded newspaper and turning more frequently, and within a few days the smell was completely gone.",
        },
        {
          name: "Nina Okafor",
          avatar: "",
          initials: "NO",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "November 2025",
          text: "Started with the vermicomposting guide since I live in an apartment. My worm bin has been running for four months now and producing the most amazing fertilizer for my houseplants. Can't believe this is free — it's the most comprehensive composting resource I've found.",
        },
      ]}
    />
  );
}
