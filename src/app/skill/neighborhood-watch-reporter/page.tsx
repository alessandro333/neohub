"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function NeighborhoodWatchReporterPage() {
  return (
    <SkillDetailPage
      title="Neighborhood Watch Reporter"
      subtitle="Community awareness powered by responsible AI"
      rating={4.4}
      reviewCount="345"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Community", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-neighborhood-watch-reporter-hero.jpg"
      aboutText="Neighborhood Watch Reporter connects NEO with your local community's safety network. It shares and receives anonymized safety alerts (suspicious activity, hazards, missing pets), generates neighborhood activity reports, and helps coordinate with local authorities. Privacy-first design ensures only relevant, verified information is shared — no racial profiling, no paranoia, just responsible community awareness."
      learnsChips={[
        "Safety alerts",
        "Community feed",
        "Anonymous reporting",
        "Authority coordination",
        "Missing pet alerts",
        "Hazard warnings",
      ]}
      pricing={[
        { label: "Aware", price: "Free", description: "Receive alerts" },
        {
          label: "Active",
          price: "$2.99/mo",
          description: "Full reporting + coordination",
          popular: true,
        },
        {
          label: "Block Captain",
          price: "$5.99/mo",
          description: "Admin tools + analytics",
        },
      ]}
      reviews={[
        {
          name: "Janet Powell",
          avatar: "",
          initials: "JP",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "Our neighborhood found a lost dog within 45 minutes thanks to the missing pet alert feature. Six households spotted the dog at different points and the community feed traced its path in real time. The owner was reunited before animal control even arrived. This is what community technology should be.",
        },
        {
          name: "Ronald Kim",
          avatar: "",
          initials: "RK",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "February 2026",
          text: "I appreciate the responsible approach to reporting. Unlike other neighborhood apps that devolve into paranoia, this one focuses on verified, actionable information. Hazard warnings have been particularly useful — someone reported a downed power line on our street and everyone was alerted within seconds.",
        },
        {
          name: "Lisa Brennan",
          avatar: "",
          initials: "LB",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "January 2026",
          text: "The Block Captain tools are great for our HOA. Monthly analytics show trends in delivery activity, visitor traffic, and reported concerns. The authority coordination feature streamlined reporting a recurring speeding issue on our street — NEO compiled data from multiple households and we submitted it together. Speed bumps are being installed next month.",
        },
      ]}
    />
  );
}
