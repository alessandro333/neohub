"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function BakingPastryPage() {
  return (
    <SkillDetailPage
      title="Baking & Pastry"
      subtitle="Precision baking with foolproof results"
      rating={4.9}
      reviewCount="1,523"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Creative", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-baking-pastry-hero.jpg"
      aboutText="Baking is science meets art, and this skill nails both. NEO monitors oven temperature in real-time, times proofing to perfection, and walks you through techniques from flaky croissants to mirror-glaze cakes. It adjusts recipes for altitude, humidity, and dietary restrictions — gluten-free sourdough that actually tastes good? Done."
      learnsChips={[
        "Bread proofing",
        "Pastry lamination",
        "Temperature precision",
        "Altitude adjustment",
        "Decoration techniques",
        "Sourdough management",
      ]}
      pricing={[
        {
          label: "Home Baker",
          price: "Free",
          description: "20 classic recipes",
        },
        {
          label: "Artisan",
          price: "$4.99/mo",
          description: "200+ recipes + video",
          popular: true,
        },
        {
          label: "Pâtissier",
          price: "$9.99/mo",
          description: "Masterclass content",
        },
      ]}
      reviews={[
        {
          name: "Sophie B.",
          avatar: "",
          initials: "SB",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "I live at 7,000 feet and every cake I've ever baked has fallen flat — literally. The altitude adjustment on this skill is a game changer. My chocolate layer cake came out perfect on the first try. I almost cried.",
        },
        {
          name: "Kenji O.",
          avatar: "",
          initials: "KO",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "February 2026",
          text: "The sourdough module alone is worth it. NEO tracked my starter's feeding schedule and told me exactly when it was ready to bake. My loaves have that perfect ear and open crumb I've been chasing for months.",
        },
        {
          name: "Hannah F.",
          avatar: "",
          initials: "HF",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "December 2025",
          text: "Made croissants from scratch for the first time and they actually had visible layers. The lamination walkthrough was incredibly detailed. Took about 8 hours total with all the chilling, but NEO kept me on schedule perfectly.",
        },
      ]}
    />
  );
}
