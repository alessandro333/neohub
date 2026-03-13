"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function SeasonalPlannerPage() {
  return (
    <SkillDetailPage
      title="Seasonal Planner"
      subtitle="Know exactly what to plant and when"
      rating={4.7}
      reviewCount="823"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Planning", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-seasonal-planner-hero.jpg"
      aboutText="Never miss a planting window again. Seasonal Planner maps your garden's microclimate, tracks frost dates and growing zones, and creates a month-by-month schedule customized to your exact location. NEO reminds you when to start seeds indoors, when to transplant, and when to harvest for peak flavor. It even accounts for companion planting so your tomatoes and basil are always neighbors."
      learnsChips={[
        "Zone mapping",
        "Frost tracking",
        "Companion planting",
        "Seed scheduling",
        "Harvest timing",
        "Succession planting",
      ]}
      pricing={[
        { label: "Hobby", price: "Free", description: "Basic calendar" },
        {
          label: "Grower",
          price: "$3.99/mo",
          description: "Full zone intelligence",
          popular: true,
        },
        {
          label: "Farm",
          price: "$8.99/mo",
          description: "Multi-plot management",
        },
      ]}
      reviews={[
        {
          name: "Margaret Liu",
          avatar: "",
          initials: "ML",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "I used to miss my planting windows every spring. Last year, Seasonal Planner reminded me to start tomato seeds indoors in March and I had the earliest harvest in my neighborhood. The companion planting suggestions are spot-on too.",
        },
        {
          name: "David Reeves",
          avatar: "",
          initials: "DR",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "The frost date tracking alone is worth it. I'm in zone 6b and it nailed our last frost to within three days. My succession planting schedule for lettuce means we haven't bought salad greens from the store since April.",
        },
        {
          name: "Priya Kapoor",
          avatar: "",
          initials: "PK",
          avatarColor: "#C4956A",
          rating: 4,
          date: "December 2025",
          text: "Great tool for planning but I wish it had more detail on fall planting for warm climates. The zone mapping feature is really accurate though, and the monthly reminders keep me on track even when life gets busy.",
        },
      ]}
    />
  );
}
