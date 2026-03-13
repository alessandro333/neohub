"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MealPrepMasterPage() {
  return (
    <SkillDetailPage
      title="Meal Prep Master"
      subtitle="Plan, batch-cook, and store like a pro"
      rating={4.7}
      reviewCount="892"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Health", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-meal-prep-master-hero.jpg"
      aboutText="Take the stress out of weeknight dinners. Meal Prep Master plans your entire week of meals based on your dietary goals, generates a consolidated grocery list, and guides NEO through batch-cooking sessions that fill your fridge with perfectly portioned, ready-to-heat containers."
      learnsChips={[
        "Meal planning",
        "Batch cooking",
        "Portion control",
        "Grocery optimization",
        "Storage techniques",
        "Macro tracking",
      ]}
      pricing={[
        { label: "Starter", price: "Free", description: "3 meals/week" },
        {
          label: "Family",
          price: "$4.99/mo",
          description: "Unlimited meals for 4",
          popular: true,
        },
        {
          label: "Nutrition",
          price: "$8.99/mo",
          description: "Dietitian-approved plans",
        },
      ]}
      reviews={[
        {
          name: "Rachel M.",
          avatar: "",
          initials: "RM",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "I meal prep every Sunday now and it takes half the time it used to. The grocery list consolidation is genius — no more buying three bunches of cilantro when one would do. I've saved about $80/week on food waste alone.",
        },
        {
          name: "David L.",
          avatar: "",
          initials: "DL",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "January 2026",
          text: "Great for someone like me who wants to eat healthy but hates deciding what to cook. The macro tracking is accurate and the portion sizes are spot on for my weight loss goals. Would love more kid-friendly options though.",
        },
        {
          name: "Aisha N.",
          avatar: "",
          initials: "AN",
          avatarColor: "#C4956A",
          rating: 5,
          date: "December 2025",
          text: "Feeding a family of five used to feel like a full-time job. Now I spend about three hours on Sunday and we're set for the whole week. The storage tips actually keep things fresh — no more soggy leftovers by Thursday.",
        },
      ]}
    />
  );
}
