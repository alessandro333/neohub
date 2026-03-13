"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PomodoroCoachPage() {
  return (
    <SkillDetailPage
      title="Pomodoro Coach"
      subtitle="Structured work sprints with smart break management"
      rating={4.6}
      reviewCount="987"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Productivity", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-pomodoro-coach-hero.jpg"
      installLabel="Install — Free"
      aboutText="Pomodoro Coach goes beyond a simple timer. NEO learns your optimal sprint duration (not everyone is a 25-minute person), adjusts break activities to actually recharge you (stretching, hydration, eye rest), and tracks your daily sprint count against your goals. It syncs with Focus Mode for total distraction elimination during sprints and provides weekly productivity reports."
      learnsChips={[
        "Adaptive sprints",
        "Break activities",
        "Sprint analytics",
        "Goal tracking",
        "Energy management",
        "Weekly reports",
      ]}
      reviews={[
        {
          name: "Olivia J.",
          avatar: "",
          rating: 5,
          date: "3 days ago",
          text: "Turns out I'm a 35-minute person, not 25. NEO figured that out after a week of tracking and my output jumped noticeably. The break activity suggestions are surprisingly effective — the 2-minute stretch routines actually help.",
          initials: "OJ",
          avatarColor: "#9BB09A",
        },
        {
          name: "Ryan M.",
          avatar: "",
          rating: 4,
          date: "10 days ago",
          text: "Love the weekly reports — seeing my sprint count trend upward is incredibly motivating. The Focus Mode sync is seamless. Would appreciate more customization on the break activities though.",
          initials: "RM",
          avatarColor: "#7B8FA1",
        },
        {
          name: "Fatima A.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "I've tried every Pomodoro app out there and this is the first one that actually adapts to me. The energy management feature noticed I crash after lunch and now schedules lighter tasks for that window. Brilliant.",
          initials: "FA",
          avatarColor: "#C4956A",
        },
      ]}
    />
  );
}
