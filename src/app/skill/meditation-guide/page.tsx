"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MeditationGuidePage() {
  return (
    <SkillDetailPage
      title="Meditation Guide"
      subtitle="Find stillness with a patient, adaptive guide"
      rating={4.7}
      reviewCount="1,345"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Wellness", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-meditation-guide-hero.jpg"
      aboutText="Meditation Guide turns NEO into a calm, reassuring presence that adapts to your experience level and emotional state. Beginner? Start with simple breathing exercises. Experienced? Explore body scans, loving-kindness, or Zen koans. NEO reads your stress levels and suggests the right practice at the right time — a quick 3-minute reset before a meeting or a deep 30-minute evening session."
      learnsChips={[
        "Guided meditation",
        "Breathwork",
        "Body scanning",
        "Stress detection",
        "Session timing",
        "Progress tracking",
      ]}
      pricing={[
        {
          label: "Mindful",
          price: "Free",
          description: "5 guided sessions",
        },
        {
          label: "Present",
          price: "$4.99/mo",
          description: "Unlimited + sleep stories",
          popular: true,
        },
        {
          label: "Awakened",
          price: "$9.99/mo",
          description: "Biometric integration",
        },
      ]}
      reviews={[
        {
          name: "Jennifer K.",
          avatar: "",
          initials: "JK",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "I've tried Headspace, Calm, all of them. The difference here is that NEO adapts in real time. It noticed my breathing was erratic during a session and switched from a body scan to simple counting breaths without skipping a beat. That responsiveness makes it feel like a real guide sitting with you.",
        },
        {
          name: "Sam E.",
          avatar: "",
          initials: "SE",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "January 2026",
          text: "The 3-minute pre-meeting reset has become non-negotiable for me. I used to walk into stressful calls with my shoulders at my ears. Now NEO catches my stress patterns and suggests a quick breathwork session right when I need it. My resting heart rate has dropped 8 bpm in two months.",
        },
        {
          name: "Dara M.",
          avatar: "",
          initials: "DM",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "December 2025",
          text: "The sleep stories are what got me hooked, but the loving-kindness meditations are what kept me. NEO's voice pacing is perfect — never rushed, never dragging. I've meditated every day for 47 days straight now, which is 46 days longer than any previous attempt.",
        },
      ]}
    />
  );
}
