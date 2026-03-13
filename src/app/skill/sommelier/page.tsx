"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function SommelierPage() {
  return (
    <SkillDetailPage
      title="Sommelier"
      subtitle="Your personal wine advisor at every meal"
      rating={4.6}
      reviewCount="634"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Beverages", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-sommelier-hero.jpg"
      aboutText="From casual Tuesday dinners to dinner party showstoppers, Sommelier pairs the perfect wine with every dish. NEO learns your palate over time, tracks what you've loved (and what you haven't), and can suggest bottles within any budget. It even manages your wine inventory and alerts you when a bottle reaches its ideal drinking window."
      learnsChips={[
        "Wine pairing",
        "Tasting notes",
        "Cellar management",
        "Budget matching",
        "Region expertise",
        "Serving temperature",
      ]}
      pricing={[
        { label: "Curious", price: "Free", description: "Basic pairings" },
        {
          label: "Enthusiast",
          price: "$5.99/mo",
          description: "Full cellar + history",
          popular: true,
        },
        {
          label: "Collector",
          price: "$11.99/mo",
          description: "Auction alerts + rare finds",
        },
      ]}
      reviews={[
        {
          name: "Catherine W.",
          avatar: "",
          initials: "CW",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "Hosted a dinner party last weekend and NEO suggested a Côtes du Rhône that paired perfectly with the lamb. My guests thought I'd been studying wine for years. The $15 bottle suggestion beat the $40 one I would have picked myself.",
        },
        {
          name: "Thomas R.",
          avatar: "",
          initials: "TR",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "January 2026",
          text: "The cellar tracking feature is what sold me. I logged about 30 bottles and it told me two were past their prime and one was hitting its sweet spot that week. Solid recommendations, though it sometimes leans too French for my New World taste.",
        },
        {
          name: "Elena V.",
          avatar: "",
          initials: "EV",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "November 2025",
          text: "I knew nothing about wine before installing this. Now I actually understand what I'm tasting and why I like certain bottles. The budget filter is fantastic — great pairings under $20 every time. It even suggested a sparkling rosé for taco night that blew my mind.",
        },
      ]}
    />
  );
}
