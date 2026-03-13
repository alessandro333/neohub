"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function SleepCoachPage() {
  return (
    <SkillDetailPage
      title="Sleep Coach"
      subtitle="Better rest through science-backed routines"
      rating={4.7}
      reviewCount="1,432"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Health", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-sleep-coach-hero.jpg"
      aboutText="Sleep Coach transforms your bedroom into a recovery sanctuary. NEO analyzes your sleep patterns, creates wind-down routines tailored to your chronotype, and controls your smart home environment — dimming lights, lowering temperature, and playing sleep sounds at precisely the right time. It tracks your sleep quality and makes micro-adjustments every night until you're waking up feeling genuinely rested."
      learnsChips={[
        "Sleep analysis",
        "Chronotype adaptation",
        "Environment control",
        "Wind-down routines",
        "Wake optimization",
        "Nap scheduling",
      ]}
      pricing={[
        { label: "Rest", price: "Free", description: "Basic tracking" },
        {
          label: "Dream",
          price: "$4.99/mo",
          description: "Full sleep coaching",
          popular: true,
        },
        {
          label: "Restore",
          price: "$9.99/mo",
          description: "Smart home integration",
        },
      ]}
      reviews={[
        {
          name: "Natalie Brooks",
          avatar: "",
          initials: "NB",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "February 2026",
          text: "I've struggled with insomnia for years. Sleep Coach identified that I'm a late chronotype trying to force an early schedule. It shifted my wind-down routine by 45 minutes and I'm falling asleep in under 15 minutes now instead of tossing for an hour. Life-changing.",
        },
        {
          name: "Michael Oduya",
          avatar: "",
          initials: "MO",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "The smart home integration is incredible. At 9:30 PM, my lights automatically dim to warm tones, the thermostat drops to 67 degrees, and NEO starts a guided breathing exercise. My sleep score has gone from an average of 62 to 84 in six weeks. The nap scheduling feature is perfect for my shift work.",
        },
        {
          name: "Clara Bergstrom",
          avatar: "",
          initials: "CB",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "November 2025",
          text: "Very impressed with the sleep analysis accuracy. It correctly identified that my coffee at 2 PM was disrupting my sleep even though I felt fine going to bed. After cutting caffeine after noon, my deep sleep increased by 22%. Wish the free tier included more detailed analytics.",
        },
      ]}
    />
  );
}
