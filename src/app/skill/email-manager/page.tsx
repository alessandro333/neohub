"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function EmailManagerPage() {
  return (
    <SkillDetailPage
      title="Email Manager"
      subtitle="Tame your inbox with intelligent prioritization"
      rating={4.6}
      reviewCount="1,876"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Communication", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-email-manager-hero.jpg"
      aboutText="Email Manager teaches NEO to understand your inbox like a seasoned executive assistant. It prioritizes messages by urgency and sender importance, drafts replies in your voice, bundles newsletters for weekend reading, and surfaces emails that need action before they become overdue. It learns what you care about and what can wait — so you spend 10 minutes on email instead of 2 hours."
      learnsChips={[
        "Priority sorting",
        "Draft replies",
        "Newsletter bundling",
        "Action detection",
        "Follow-up alerts",
        "VIP filtering",
      ]}
      pricing={[
        { label: "Tidy", price: "Free", description: "Smart sorting" },
        {
          label: "Efficient",
          price: "$5.99/mo",
          description: "AI drafts + priority",
          popular: true,
        },
        {
          label: "Zero Inbox",
          price: "$11.99/mo",
          description: "Full automation + delegation",
        },
      ]}
      reviews={[
        {
          name: "Tom H.",
          avatar: "",
          rating: 5,
          date: "3 days ago",
          text: "I went from 200+ unread emails daily to inbox zero by 10am. The draft replies sound exactly like me — my colleagues can't tell the difference. The newsletter bundling for Sunday morning reading is a nice touch.",
          initials: "TH",
          avatarColor: "#7B8FA1",
        },
        {
          name: "Angela R.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "The VIP filtering is fantastic. Important client emails now surface immediately while everything else waits. Only complaint is it took about two weeks to fully learn my priorities, but once calibrated it's perfect.",
          initials: "AR",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Chris N.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "The action detection caught a deadline buried in a thread I would have missed. That alone paid for a year of the subscription. This skill genuinely reduced my work anxiety around email.",
          initials: "CN",
          avatarColor: "#8B7B6B",
        },
      ]}
    />
  );
}
