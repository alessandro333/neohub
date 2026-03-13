"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MentalHealthCheckinPage() {
  return (
    <SkillDetailPage
      title="Mental Health Check-in"
      subtitle="Daily emotional wellness tracking with care"
      rating={4.8}
      reviewCount="2,345"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Mental Health", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-mental-health-checkin-hero.jpg"
      aboutText="Mental Health Check-in creates a structured, judgment-free space for daily emotional awareness. NEO asks thoughtful questions at times you choose, tracks your mood patterns with beautiful visualizations, flags concerning trends gently, and provides evidence-based coping strategies. It integrates with Therapist's Assistant for a complete mental wellness ecosystem. Your data is fully private and never shared without explicit consent."
      learnsChips={[
        "Daily check-ins",
        "Mood visualization",
        "Coping strategies",
        "Trend detection",
        "Gratitude prompts",
        "Crisis resources",
      ]}
      pricing={[
        { label: "Aware", price: "Free", description: "Basic check-ins" },
        {
          label: "Mindful",
          price: "$5.99/mo",
          description: "Full analytics + strategies",
          popular: true,
        },
        {
          label: "Supported",
          price: "$11.99/mo",
          description: "Therapist integration",
        },
      ]}
      reviews={[
        {
          name: "Emily Zhao",
          avatar: "",
          initials: "EZ",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "This skill helped me realize I was heading into a depressive episode three weeks before it would have hit. The trend detection flagged gradually declining mood scores and decreased energy. I was able to reach out to my therapist early and adjust my medication before things got bad. That alone is priceless.",
        },
        {
          name: "Ryan O'Malley",
          avatar: "",
          initials: "RO",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "February 2026",
          text: "The daily check-ins take less than two minutes but the impact is enormous. I never tracked my emotions before and I was shocked to see how much my mood correlates with exercise and sleep. The gratitude prompts at the end of each check-in have become my favorite part of the morning. Data privacy is handled thoughtfully too.",
        },
        {
          name: "Keiko Watanabe",
          avatar: "",
          initials: "KW",
          avatarColor: "#C4956A",
          rating: 5,
          date: "January 2026",
          text: "The coping strategies are evidence-based and actually helpful, not just generic 'take a deep breath' advice. When it detected sustained high anxiety, it suggested specific grounding techniques that worked for my pattern. The mood visualizations are beautiful and genuinely insightful. My therapist loves the progress reports I share.",
        },
      ]}
    />
  );
}
