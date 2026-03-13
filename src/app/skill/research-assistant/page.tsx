"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ResearchAssistantPage() {
  return (
    <SkillDetailPage
      title="Research Assistant"
      subtitle="Deep research organized and synthesized for you"
      rating={4.8}
      reviewCount="1,432"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Knowledge", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-research-assistant-hero.jpg"
      aboutText="Research Assistant turns NEO into a tireless analyst that gathers, organizes, and synthesizes information from multiple sources. Give it a topic and it returns structured briefs with key findings, source rankings, and contrasting viewpoints. It tracks evolving topics over time, flags new developments, and builds a searchable knowledge base that grows smarter with every query."
      learnsChips={[
        "Source synthesis",
        "Citation tracking",
        "Topic monitoring",
        "Knowledge base",
        "Fact verification",
        "Trend analysis",
      ]}
      pricing={[
        {
          label: "Curious",
          price: "Free",
          description: "5 research queries/week",
        },
        {
          label: "Analyst",
          price: "$7.99/mo",
          description: "Unlimited + knowledge base",
          popular: true,
        },
        {
          label: "Scholar",
          price: "$14.99/mo",
          description: "Academic sources + exports",
        },
      ]}
      reviews={[
        {
          name: "Dr. Elena V.",
          avatar: "",
          rating: 5,
          date: "5 days ago",
          text: "As a consultant, I need to get up to speed on new industries fast. This skill produced a market analysis brief in 20 minutes that would have taken my junior analyst two days. The source ranking is impressively reliable.",
          initials: "EV",
          avatarColor: "#C4956A",
        },
        {
          name: "Nathan B.",
          avatar: "",
          rating: 5,
          date: "2 weeks ago",
          text: "The topic monitoring feature is incredible. I'm tracking three emerging technologies and NEO sends me a weekly digest with only the developments that actually matter. No noise, just signal.",
          initials: "NB",
          avatarColor: "#9BB09A",
        },
        {
          name: "Lisa Chang",
          avatar: "",
          rating: 4,
          date: "3 weeks ago",
          text: "The knowledge base feature is a game-changer for my PhD research. Every query builds on previous ones and the citation tracking keeps everything organized. Would love better integration with Zotero though.",
          initials: "LC",
          avatarColor: "#7B8FA1",
        },
      ]}
    />
  );
}
