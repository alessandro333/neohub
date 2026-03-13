"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function VegetableFarmerPage() {
  return (
    <SkillDetailPage
      title="Vegetable Farmer"
      subtitle="Grow enough to feed your family from your backyard"
      rating={4.7}
      reviewCount="891"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Food", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-vegetable-farmer-hero.jpg"
      aboutText="From raised beds to full plots, Vegetable Farmer gives NEO deep expertise in food production. It designs efficient garden layouts that maximize yield per square foot, manages crop rotation across seasons, and alerts you to watering needs based on weather forecasts. Track your harvest totals, calculate the money you've saved versus store prices, and feel the deep satisfaction of eating something you grew yourself."
      learnsChips={[
        "Bed layout",
        "Crop rotation",
        "Yield tracking",
        "Weather integration",
        "Irrigation scheduling",
        "Seed saving",
      ]}
      pricing={[
        {
          label: "Backyard",
          price: "Free",
          description: "Small plot basics",
        },
        {
          label: "Homestead",
          price: "$4.99/mo",
          description: "Full season management",
          popular: true,
        },
        {
          label: "Market",
          price: "$9.99/mo",
          description: "Surplus selling + CSA tools",
        },
      ]}
      reviews={[
        {
          name: "Robert Tanaka",
          avatar: "",
          initials: "RT",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "Our family of four ate almost entirely from our backyard garden last summer. The bed layout optimizer fit 30% more vegetables into our 200 square foot plot than I thought possible. The yield tracker says we saved over $1,400 on groceries between June and October.",
        },
        {
          name: "Lisa Johansson",
          avatar: "",
          initials: "LJ",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "January 2026",
          text: "The crop rotation feature is what keeps me coming back. Year two in the same beds and my soil is actually getting better, not worse. The weather integration warned me about an unexpected frost and I covered my peppers just in time. Would have lost the whole row otherwise.",
        },
        {
          name: "Andre Williams",
          avatar: "",
          initials: "AW",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "November 2025",
          text: "Excellent for beginners. I had never grown anything before and the step-by-step approach made it manageable. Started with just tomatoes and zucchini and now I'm planning a full spring garden. The seed saving guide is going to save me money next season too.",
        },
      ]}
    />
  );
}
