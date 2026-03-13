"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function LifeCoachPage() {
  return (
    <SkillDetailPage
      title="Life Coach"
      subtitle="Structured guidance for goals that actually stick"
      rating={4.7}
      reviewCount="1,876"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Productivity", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-life-coach-hero.jpg"
      aboutText="Life Coach brings the structure and accountability of a professional coach into your daily routine. NEO helps you define meaningful goals, breaks them into weekly milestones, and checks in with honest but encouraging progress reviews. It adapts its coaching style to your personality — direct for some, gentle for others — and celebrates your wins, no matter how small."
      learnsChips={[
        "Goal setting",
        "Habit tracking",
        "Weekly reviews",
        "Accountability",
        "Motivation patterns",
        "Progress visualization",
      ]}
      pricing={[
        { label: "Starter", price: "Free", description: "3 active goals" },
        {
          label: "Committed",
          price: "$6.99/mo",
          description: "Unlimited goals + deep coaching",
          popular: true,
        },
        {
          label: "Transform",
          price: "$14.99/mo",
          description: "Video journaling + AI analysis",
        },
      ]}
      reviews={[
        {
          name: "Ryan S.",
          avatar: "",
          initials: "RS",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "March 2026",
          text: "I've tried every productivity app out there and nothing stuck. The difference with Life Coach is that NEO actually adapts to how I work. It learned that I need blunt accountability in the morning but gentle encouragement at night. I've hit my gym goal every week for two months straight.",
        },
        {
          name: "Patricia G.",
          avatar: "",
          initials: "PG",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "The weekly review sessions are genuinely insightful. NEO pointed out that I consistently abandon goals around week three and suggested smaller milestones to get past that hump. It was right — I finished my online course for the first time ever. Could use more career-specific coaching templates though.",
        },
        {
          name: "James W.",
          avatar: "",
          initials: "JW",
          avatarColor: "#C4956A",
          rating: 5,
          date: "November 2025",
          text: "Set a goal to write a novel in six months. NEO broke it into daily word counts, adjusted for busy days, and celebrated every chapter milestone with a little summary of my progress. I'm on chapter 14 and actually believe I'll finish. The progress visualization keeps me motivated every single day.",
        },
      ]}
    />
  );
}
