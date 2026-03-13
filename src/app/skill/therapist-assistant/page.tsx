"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function TherapistAssistantPage() {
  return (
    <SkillDetailPage
      title="Therapist's Assistant"
      subtitle="Reflective listening and mood tracking between sessions"
      rating={4.9}
      reviewCount="1,987"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Health", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-therapist-assistant-hero.jpg"
      aboutText="Designed with input from licensed therapists, this skill gives NEO the ability to practice reflective listening, track your mood patterns over time, and help you prepare for therapy sessions with structured journaling prompts. It never diagnoses or prescribes — instead, it creates a safe, judgment-free space to process your thoughts. Your mood data can be exported for your therapist to review, bridging the gap between sessions."
      learnsChips={[
        "Reflective listening",
        "Mood tracking",
        "Journal prompts",
        "CBT exercises",
        "Session prep",
        "Therapist export",
        "Crisis resources",
        "Pattern recognition",
      ]}
      pricing={[
        {
          label: "Journal",
          price: "Free",
          description: "Basic mood tracking",
        },
        {
          label: "Reflect",
          price: "$7.99/mo",
          description: "AI-guided journaling",
          popular: true,
        },
        {
          label: "Clinical",
          price: "$14.99/mo",
          description: "Therapist integration",
        },
      ]}
      reviews={[
        {
          name: "Kira L.",
          avatar: "",
          initials: "KL",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "March 2026",
          text: "I see my therapist every two weeks, and so much happens in between that I'd forget half of it by session time. The session prep feature helps me organize my thoughts beforehand, and my therapist said my exported mood data has made our sessions significantly more productive. This doesn't replace therapy — it makes it work better.",
        },
        {
          name: "Michael T.",
          avatar: "",
          initials: "MT",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "The pattern recognition found something I'd been missing for years — my worst anxiety days consistently follow nights where I scroll my phone past midnight. My therapist confirmed this aligns with what she's been trying to tell me. Seeing the data made it click in a way that words alone never did.",
        },
        {
          name: "Rosa A.",
          avatar: "",
          initials: "RA",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "December 2025",
          text: "I was nervous about an AI involved in my mental health, but this skill is incredibly respectful about boundaries. It never tries to be my therapist — it just listens, asks gentle follow-up questions, and helps me journal. When I mentioned feeling hopeless once, it immediately and calmly provided crisis resources. The care in how this was designed really shows.",
        },
      ]}
    />
  );
}
