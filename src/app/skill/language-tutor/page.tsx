"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function LanguageTutorPage() {
  return (
    <SkillDetailPage
      title="Language Tutor"
      subtitle="Learn naturally through conversation, not flashcards"
      rating={4.8}
      reviewCount="2,103"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Education", color: "#D4DFE8" },
        { label: "Culture", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-language-tutor-hero.jpg"
      aboutText="Forget boring drills. Language Tutor turns NEO into a patient conversation partner who adapts to your level in 12 languages. It corrects pronunciation in real-time, introduces vocabulary in context during daily activities, and creates immersive scenarios — ordering coffee in Paris or haggling at a Tokyo market. Progress feels natural because it's woven into your actual life."
      learnsChips={[
        "Pronunciation coaching",
        "Contextual vocabulary",
        "Grammar patterns",
        "Cultural nuance",
        "Conversation practice",
        "Reading comprehension",
      ]}
      pricing={[
        {
          label: "Tourist",
          price: "Free",
          description: "1 language, basics",
        },
        {
          label: "Polyglot",
          price: "$6.99/mo",
          description: "All 12 languages",
          popular: true,
        },
        {
          label: "Fluent",
          price: "$12.99/mo",
          description: "Native speaker sessions",
        },
      ]}
      reviews={[
        {
          name: "Emma S.",
          avatar: "",
          initials: "ES",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "I've been learning Japanese for years with apps and never felt comfortable speaking. After a month with Language Tutor, I had a full conversation with my colleague from Osaka and she complimented my pronunciation. The immersive scenarios — like ordering at an izakaya — made all the difference.",
        },
        {
          name: "Ricardo F.",
          avatar: "",
          initials: "RF",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "NEO started introducing French vocabulary during my morning routine. Now I know the words for everything in my kitchen without ever sitting down to study. It corrected my awful 'r' pronunciation patiently about 200 times until I got it. No judgment, just encouragement.",
        },
        {
          name: "Anja B.",
          avatar: "",
          initials: "AB",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "December 2025",
          text: "The cultural nuance teaching sets this apart from every other language tool I've tried. It doesn't just teach you words — it teaches you when NOT to use certain phrases and why. Learned more about Korean honorifics in a week than in a semester of classes.",
        },
      ]}
    />
  );
}
