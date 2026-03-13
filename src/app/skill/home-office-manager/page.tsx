"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function HomeOfficeManagerPage() {
  return (
    <SkillDetailPage
      title="Home Office Manager"
      subtitle="Optimize your remote work environment"
      rating={4.7}
      reviewCount="1,234"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Home", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-home-office-manager-hero.jpg"
      aboutText="Working from home is permanent — your setup should be too. Home Office Manager helps NEO optimize every aspect of your remote workspace. It monitors lighting for video calls, reminds you to adjust your standing desk, tracks your sitting/standing ratio, manages meeting room bookings in your home, and creates work-life boundary rituals that signal 'commute over' and 'workday done.'"
      learnsChips={[
        "Lighting optimization",
        "Desk scheduling",
        "Boundary rituals",
        "Video call prep",
        "Ergonomic monitoring",
        "Ambient management",
      ]}
      pricing={[
        { label: "Remote", price: "Free", description: "Basic monitoring" },
        {
          label: "Hybrid",
          price: "$4.99/mo",
          description: "Full optimization",
          popular: true,
        },
        {
          label: "Executive",
          price: "$9.99/mo",
          description: "Multi-room + smart home",
        },
      ]}
      reviews={[
        {
          name: "David C.",
          avatar: "",
          rating: 5,
          date: "4 days ago",
          text: "The boundary rituals changed everything for me. NEO dims the office lights, plays a specific playlist, and switches my status at exactly 6pm. My partner says I'm actually present in the evenings now instead of mentally still at work.",
          initials: "DC",
          avatarColor: "#C4956A",
        },
        {
          name: "Sarah W.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "The video call prep is fantastic — it checks my lighting, background, and audio levels before every call. Saved me from presenting to a client with terrible backlighting. The standing desk reminders are a nice bonus.",
          initials: "SW",
          avatarColor: "#D4A5A0",
        },
        {
          name: "James K.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "I connected it to my smart home setup and it's like having a personal office manager. Lights adjust for focus vs calls, temperature stays optimal, and it even tracked that I was sitting 80% of the day and fixed it.",
          initials: "JK",
          avatarColor: "#7B8FA1",
        },
      ]}
    />
  );
}
