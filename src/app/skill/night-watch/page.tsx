"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function NightWatchPage() {
  return (
    <SkillDetailPage
      title="Night Watch"
      subtitle="Intelligent overnight monitoring with smart alerts"
      rating={4.8}
      reviewCount="2,109"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Safety", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-night-watch-hero.jpg"
      aboutText="Sleep soundly knowing NEO is watching. Night Watch activates intelligent monitoring after bedtime — distinguishing between your cat walking across the kitchen and an actual security concern. It monitors doors, windows, and unusual sounds, adjusts lighting to deter prowlers, and only wakes you for genuine alerts. Morning reports summarize overnight activity so you always know what happened while you slept."
      learnsChips={[
        "Sound classification",
        "Motion analysis",
        "Smart lighting",
        "Alert filtering",
        "Morning reports",
        "Pet recognition",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "Sound monitoring" },
        {
          label: "Sentinel",
          price: "$5.99/mo",
          description: "Full monitoring + reports",
          popular: true,
        },
        {
          label: "Fortress",
          price: "$12.99/mo",
          description: "Multi-zone + smart home",
        },
      ]}
      reviews={[
        {
          name: "Karen Whitmore",
          avatar: "",
          initials: "KW",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "We live in a rural area and used to wake up to every raccoon and deer setting off our old motion sensors. Night Watch learned our property's normal nighttime activity within a week. Zero false alarms in two months, and the one time a car pulled into our driveway at 2 AM, it woke me immediately.",
        },
        {
          name: "Daniel Okafor",
          avatar: "",
          initials: "DO",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "The morning reports are my favorite feature. Every day I see a summary — doors stayed locked, cat was active at 3 AM (as usual), furnace cycled normally. It's like having a night security guard who writes you a brief every morning. My anxiety about break-ins has dropped to zero.",
        },
        {
          name: "Megan Foster",
          avatar: "",
          initials: "MF",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "January 2026",
          text: "The smart lighting deterrence is clever — when it detects someone approaching the house at night, it turns on interior lights in a natural pattern that suggests someone is awake. Our neighborhood had a string of break-ins and our house was skipped. Could be coincidence, but I'm not canceling this subscription.",
        },
      ]}
    />
  );
}
