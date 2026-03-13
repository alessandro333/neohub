"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function NutritionTrackerPage() {
  return (
    <SkillDetailPage
      title="Nutrition Tracker"
      subtitle="Effortless food logging with real insights"
      rating={4.6}
      reviewCount="1,789"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Kitchen", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-nutrition-tracker-hero.jpg"
      aboutText="Forget tedious manual food logging. Nutrition Tracker uses NEO's camera to identify meals and estimate portions automatically. It builds a complete picture of your dietary habits over time, spots patterns you'd never notice (you eat 40% more sugar on Fridays), and provides gentle nudges — not guilt trips — toward better choices. Syncs with fitness skills for a complete health picture."
      learnsChips={[
        "Photo logging",
        "Portion estimation",
        "Pattern analysis",
        "Nutrient breakdown",
        "Hydration tracking",
        "Trend reports",
      ]}
      pricing={[
        { label: "Log", price: "Free", description: "Basic tracking" },
        {
          label: "Insight",
          price: "$4.99/mo",
          description: "AI analysis + patterns",
          popular: true,
        },
        {
          label: "Health",
          price: "$9.99/mo",
          description: "Blood work integration",
        },
      ]}
      reviews={[
        {
          name: "Jordan Blake",
          avatar: "",
          initials: "JB",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "I've tried every food logging app and always quit after a week because they're so tedious. With this I just point NEO at my plate and it logs everything. The pattern analysis blew my mind — it showed me I consistently under-eat protein at lunch and overcompensate with snacks by 4 PM.",
        },
        {
          name: "Samantha Liu",
          avatar: "",
          initials: "SL",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "The photo logging is about 85% accurate on portions, which is good enough for tracking trends. The weekly reports are beautifully designed and actually useful. It noticed I eat way more sodium on weekends when we order takeout. No judgment, just data and gentle suggestions.",
        },
        {
          name: "Diego Morales",
          avatar: "",
          initials: "DM",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "December 2025",
          text: "Paired this with Personal Trainer and the synergy is fantastic. It automatically adjusts my calorie recommendations based on workout intensity. The hydration tracking with smart bottle integration is a nice touch. Dropped 12 pounds in two months without ever feeling deprived.",
        },
      ]}
    />
  );
}
