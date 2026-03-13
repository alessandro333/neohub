"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PestDetectivePage() {
  return (
    <SkillDetailPage
      title="Pest Detective"
      subtitle="Identify and manage garden threats naturally"
      rating={4.6}
      reviewCount="567"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Health", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-pest-detective-hero.jpg"
      aboutText="Something's eating your lettuce? Pest Detective uses NEO's camera to identify insects, diseases, and nutrient deficiencies from a single photo. It recommends organic solutions first, tracks pest populations over time, and alerts you to seasonal threats before they arrive. Your garden's immune system, powered by AI."
      learnsChips={[
        "Pest identification",
        "Disease diagnosis",
        "Organic solutions",
        "Prevention alerts",
        "Beneficial insects",
        "Soil health",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Carlos Mendoza",
          avatar: "",
          initials: "CM",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "Saved my entire tomato crop last summer. I noticed weird spots on the leaves, snapped a photo, and Pest Detective identified early blight within seconds. The organic treatment suggestion — a baking soda spray — actually worked perfectly.",
        },
        {
          name: "Hannah Park",
          avatar: "",
          initials: "HP",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "Really impressed with how accurately it identifies pests. It correctly spotted aphids on my roses and recommended introducing ladybugs rather than spraying. The seasonal alerts are helpful too — warned me about Japanese beetles a full month before they appeared.",
        },
        {
          name: "Thomas Wright",
          avatar: "",
          initials: "TW",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "November 2025",
          text: "The beneficial insect guide alone makes this skill essential. I learned which bugs to keep and which to remove. My garden is healthier than ever and I haven't used a single chemical pesticide this year. Free is an absolute steal for this.",
        },
      ]}
    />
  );
}
