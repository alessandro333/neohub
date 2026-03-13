"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function IndoorJunglePage() {
  return (
    <SkillDetailPage
      title="Indoor Jungle"
      subtitle="Transform your home into a thriving plant paradise"
      rating={4.8}
      reviewCount="1,245"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Home", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-indoor-jungle-hero.jpg"
      aboutText="Monstera drooping? Fiddle leaf fig throwing a tantrum? Indoor Jungle makes NEO fluent in houseplant. It creates watering schedules for every plant in your collection, adjusts care for seasonal light changes, and diagnoses problems from a photo. It even suggests where to place new plants based on your home's light map and aesthetic goals."
      learnsChips={[
        "Plant identification",
        "Watering schedules",
        "Light mapping",
        "Repotting timing",
        "Propagation",
        "Pest prevention",
      ]}
      pricing={[
        {
          label: "Seedling",
          price: "Free",
          description: "Up to 10 plants",
        },
        {
          label: "Greenhouse",
          price: "$3.99/mo",
          description: "Unlimited plants + diagnostics",
          popular: true,
        },
        {
          label: "Botanist",
          price: "$7.99/mo",
          description: "Rare plant sourcing + community",
        },
      ]}
      reviews={[
        {
          name: "Olivia Chen",
          avatar: "",
          initials: "OC",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "March 2026",
          text: "I've gone from three sad succulents to 47 thriving plants in eight months. The watering schedule alone saved my calathea — turns out I was overwatering by a lot. The light mapping feature told me exactly which plants would work in my dim bathroom. Every one of them is flourishing.",
        },
        {
          name: "Marcus Webb",
          avatar: "",
          initials: "MW",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "January 2026",
          text: "The propagation guides are phenomenal. I turned one pothos into twelve using the step-by-step water propagation instructions. Friends keep asking how my apartment looks like a botanical garden. The seasonal light adjustment reminders are a small touch that makes a huge difference.",
        },
        {
          name: "Fatima Al-Rashid",
          avatar: "",
          initials: "FA",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "December 2025",
          text: "Diagnosed root rot on my monstera from a single photo and the treatment plan worked. The repotting reminders are perfectly timed. I'm on the Greenhouse plan and it's well worth it for the diagnostics feature — I've saved at least five plants that I would have otherwise lost.",
        },
      ]}
    />
  );
}
