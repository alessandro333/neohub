"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function BaristaProPage() {
  return (
    <SkillDetailPage
      title="Barista Pro"
      subtitle="Craft café-quality drinks at home"
      rating={4.8}
      reviewCount="1,247"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Beverages", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-barista-pro-hero.jpg"
      aboutText="Turn your kitchen counter into a specialty coffee bar. Barista Pro teaches NEO to pull perfect espresso shots, steam milk to silky microfoam, and master latte art — from rosettas to tulips. It knows your favorite drink by time of day and adjusts grind size and water temperature for every bean variety."
      learnsChips={[
        "Espresso extraction",
        "Milk steaming",
        "Latte art",
        "Pour-over technique",
        "Bean identification",
        "Grind calibration",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "5 drink recipes" },
        {
          label: "Pro",
          price: "$3.99/mo",
          description: "Unlimited recipes + latte art",
          popular: true,
        },
        {
          label: "Master",
          price: "$7.99/mo",
          description: "Bean sourcing + roast profiles",
        },
      ]}
      reviews={[
        {
          name: "Marcus T.",
          avatar: "",
          initials: "MT",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "I used to spend $6 every morning at the café down the street. After two weeks with Barista Pro, my home espresso tastes better than theirs. The grind calibration tips alone saved my shots from being bitter.",
        },
        {
          name: "Priya S.",
          avatar: "",
          initials: "PS",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "January 2026",
          text: "The latte art module is surprisingly detailed — I can now do a decent rosetta after a week of practice. Only wish it had more guidance on alternative milks, since oat milk froths differently than dairy.",
        },
        {
          name: "Jordan K.",
          avatar: "",
          initials: "JK",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "December 2025",
          text: "NEO figured out that I prefer a cortado in the morning and a pour-over after lunch. It adjusts the water temp for my light roast beans without me asking. This is the skill I use most every single day.",
        },
      ]}
    />
  );
}
