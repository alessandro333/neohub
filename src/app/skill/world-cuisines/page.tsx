"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function WorldCuisinesPage() {
  return (
    <SkillDetailPage
      title="World Cuisines"
      subtitle="Travel the globe from your kitchen"
      rating={4.8}
      reviewCount="756"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Culture", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-world-cuisines-hero.jpg"
      aboutText="From Thai street food to French haute cuisine, World Cuisines takes NEO on a culinary tour of 40+ countries. Each module teaches authentic techniques, explains ingredient substitutions for hard-to-find items, and shares the cultural stories behind every dish. Weekly 'passport stamps' unlock new regional specialties."
      learnsChips={[
        "Regional techniques",
        "Spice profiles",
        "Ingredient sourcing",
        "Cultural context",
        "Substitution logic",
        "Presentation styles",
      ]}
      pricing={[
        { label: "Explorer", price: "Free", description: "5 countries" },
        {
          label: "Traveler",
          price: "$4.99/mo",
          description: "All 40+ countries",
          popular: true,
        },
        {
          label: "Ambassador",
          price: "$9.99/mo",
          description: "Live chef sessions",
        },
      ]}
      reviews={[
        {
          name: "Liam C.",
          avatar: "",
          initials: "LC",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "February 2026",
          text: "Made authentic pad thai last week and my Thai colleague said it was the closest to home she's had outside Bangkok. The trick was the tamarind paste ratio NEO suggested. The cultural backstory for each dish makes cooking feel like traveling.",
        },
        {
          name: "Fatima A.",
          avatar: "",
          initials: "FA",
          avatarColor: "#C4956A",
          rating: 5,
          date: "January 2026",
          text: "The ingredient substitution feature is essential if you don't live near an Asian or Middle Eastern grocery. It suggested using sumac when I couldn't find amchur powder and the result was nearly identical. My family does a different country every Friday now.",
        },
        {
          name: "Derek W.",
          avatar: "",
          initials: "DW",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "November 2025",
          text: "The passport stamp system is oddly motivating — I've unlocked 12 countries so far. Japanese module is the standout; the dashi technique it taught me completely changed my miso soup. Would love to see more African cuisines added.",
        },
      ]}
    />
  );
}
