"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function BreathingMindfulnessPage() {
  return (
    <SkillDetailPage
      title="Breathing & Mindfulness"
      subtitle="Calm your nervous system in minutes"
      rating={4.8}
      reviewCount="1,567"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Mental Health", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-breathing-mindfulness-hero.jpg"
      aboutText="When anxiety spikes or focus fades, Breathing & Mindfulness gives NEO a toolkit of clinically-validated techniques to bring you back to center. From box breathing to the 4-7-8 method, physiological sighs to progressive muscle relaxation — each technique is guided by NEO's calm voice with real-time pacing that adapts to your breath rate. Perfect for micro-breaks during work or full mindfulness sessions."
      learnsChips={[
        "Box breathing",
        "4-7-8 technique",
        "Body scan",
        "Progressive relaxation",
        "Focus restoration",
        "Stress detection",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Yuki Tanaka",
          avatar: "",
          initials: "YT",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "I use the box breathing exercise before every important meeting. It takes three minutes and completely resets my nervous system. The stress detection feature noticed my breathing was shallow during a deadline crunch and suggested a physiological sigh break. That tiny intervention prevented a full anxiety spiral.",
        },
        {
          name: "Catherine Wells",
          avatar: "",
          initials: "CW",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "January 2026",
          text: "The progressive muscle relaxation sessions are better than any app I've paid for. NEO's voice pacing adapts to how quickly I'm actually relaxing rather than rushing through a script. I sleep so much better on nights when I do the body scan. Incredible that this is free.",
        },
        {
          name: "Omar Farouk",
          avatar: "",
          initials: "OF",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "December 2025",
          text: "As someone with generalized anxiety, this skill has become essential to my daily routine. The 4-7-8 technique before bed is now non-negotiable for me. The focus restoration exercises between deep work sessions have noticeably improved my afternoon productivity. Genuinely grateful this exists.",
        },
      ]}
    />
  );
}
