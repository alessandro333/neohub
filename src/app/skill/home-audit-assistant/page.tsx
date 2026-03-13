"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function HomeAuditAssistantPage() {
  return (
    <SkillDetailPage
      title="Home Audit Assistant"
      subtitle="Comprehensive security assessment for your home"
      rating={4.5}
      reviewCount="432"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Assessment", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-home-audit-assistant-hero.jpg"
      aboutText="Home Audit Assistant conducts thorough security assessments of your home using NEO's sensors and camera. It checks locks, identifies vulnerable entry points, evaluates lighting blind spots, and rates your overall security posture with actionable recommendations. Quarterly re-audits track improvements and flag new concerns. Think of it as a professional security consultation that runs continuously."
      learnsChips={[
        "Entry point assessment",
        "Lock evaluation",
        "Lighting analysis",
        "Security scoring",
        "Recommendation engine",
        "Quarterly audits",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "One-time audit" },
        {
          label: "Protected",
          price: "$4.99/mo",
          description: "Continuous monitoring + audits",
          popular: true,
        },
        {
          label: "Secured",
          price: "$9.99/mo",
          description: "Professional review + insurance docs",
        },
      ]}
      reviews={[
        {
          name: "Frank Donahue",
          avatar: "",
          initials: "FD",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "February 2026",
          text: "The initial audit found three things I never would have noticed: a basement window that didn't lock properly, a dark spot between my garage and side door, and a shrub that completely hid my front window from the street. Fixed all three for under $200 and my security score jumped from 62 to 89.",
        },
        {
          name: "Maria Santos",
          avatar: "",
          initials: "MS",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "Very thorough and practical. It doesn't just say 'improve your locks' — it recommends specific products and estimates costs. The quarterly re-audit is motivating because you see your score improve as you address recommendations. My insurance company even gave me a small discount after I shared the report.",
        },
        {
          name: "Gary Thornton",
          avatar: "",
          initials: "GT",
          avatarColor: "#C4956A",
          rating: 4,
          date: "March 2026",
          text: "As a new homeowner, I had no idea where to start with security. Home Audit Assistant walked me through every entry point, rated my existing locks, and prioritized recommendations by impact and cost. The lighting analysis was especially useful — two motion-sensor lights later and my backyard feels completely secure.",
        },
      ]}
    />
  );
}
