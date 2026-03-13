"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function HerbGardenProPage() {
  return (
    <SkillDetailPage
      title="Herb Garden Pro"
      subtitle="Fresh herbs year-round, indoors or out"
      rating={4.8}
      reviewCount="934"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Kitchen", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-herb-garden-pro-hero.jpg"
      aboutText="From windowsill basil to a full outdoor herb spiral, Herb Garden Pro makes NEO your personal herbalist. It monitors moisture, light, and temperature for 50+ herb varieties, tells you the perfect moment to harvest for maximum flavor, and even suggests herb combinations for your cooking. Pair it with Chef's Table for a farm-to-table experience that starts three feet from your stove."
      learnsChips={[
        "Herb varieties",
        "Harvest timing",
        "Indoor growing",
        "Light optimization",
        "Drying & preservation",
        "Culinary pairing",
      ]}
      pricing={[
        { label: "Sprout", price: "Free", description: "10 common herbs" },
        {
          label: "Herbalist",
          price: "$3.99/mo",
          description: "50+ varieties + drying guide",
          popular: true,
        },
        {
          label: "Apothecary",
          price: "$7.99/mo",
          description: "Medicinal herbs + tinctures",
        },
      ]}
      reviews={[
        {
          name: "Elena Rossi",
          avatar: "",
          initials: "ER",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "March 2026",
          text: "I went from killing every basil plant I bought to having a windowsill overflowing with herbs. The harvest timing feature is genius — it told me to pick my basil right before flowering and the flavor difference was incredible. My pesto has never been better.",
        },
        {
          name: "James O'Connor",
          avatar: "",
          initials: "JO",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "The Herbalist tier is absolutely worth it. I'm growing Thai basil, lemon verbena, and six types of mint that I didn't even know existed. The drying guide helped me preserve enough oregano and thyme to last through winter. The culinary pairing suggestions are a great bonus.",
        },
        {
          name: "Amira Hassan",
          avatar: "",
          initials: "AH",
          avatarColor: "#C4956A",
          rating: 4,
          date: "December 2025",
          text: "Really solid for indoor herb growing. The light optimization feature correctly identified that my north-facing kitchen window wasn't enough for rosemary and suggested I move it. Only wish it had more information on Middle Eastern herbs like za'atar and sumac.",
        },
      ]}
    />
  );
}
