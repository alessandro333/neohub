"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function DietaryCoachPage() {
  return (
    <SkillDetailPage
      title="Dietary Coach"
      subtitle="Eat smarter with personalized nutrition guidance"
      rating={4.7}
      reviewCount="1,089"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Wellness", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-dietary-coach-hero.jpg"
      aboutText="Whether you're managing allergies, going keto, or training for a marathon, Dietary Coach adapts every meal recommendation to your specific needs. NEO tracks your intake, flags potential deficiencies, and suggests recipes that taste great while hitting your macros. It syncs with your fitness data to adjust calorie targets automatically."
      learnsChips={[
        "Allergy tracking",
        "Macro calculation",
        "Deficiency alerts",
        "Goal adaptation",
        "Recipe substitution",
        "Fitness sync",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "Daily tracking" },
        {
          label: "Plus",
          price: "$5.99/mo",
          description: "AI meal suggestions",
          popular: true,
        },
        {
          label: "Clinical",
          price: "$12.99/mo",
          description: "Dietitian review",
        },
      ]}
      reviews={[
        {
          name: "Jamie R.",
          avatar: "",
          initials: "JR",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "March 2026",
          text: "I have celiac disease and a tree nut allergy, and finding recipes that work for me used to be a nightmare. Dietary Coach filters everything automatically and the substitution suggestions are actually good — not just 'replace flour with sadness.'",
        },
        {
          name: "Tanya H.",
          avatar: "",
          initials: "TH",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "January 2026",
          text: "Training for my first half marathon and the calorie adjustment based on my run data is incredibly useful. On long run days it bumps up carbs and after rest days it shifts toward protein. Lost 8 pounds while actually eating more.",
        },
        {
          name: "Brian K.",
          avatar: "",
          initials: "BK",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "December 2025",
          text: "The deficiency alert caught that I was consistently low on iron and B12 — my doctor confirmed it at my next checkup. Really impressed by the accuracy. Only gripe is the recipe variety could be wider for keto.",
        },
      ]}
    />
  );
}
