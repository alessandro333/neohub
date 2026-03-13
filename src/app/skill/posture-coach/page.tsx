"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PostureCoachPage() {
  return (
    <SkillDetailPage
      title="Posture Coach"
      subtitle="Stand taller, sit better, feel the difference"
      rating={4.5}
      reviewCount="654"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Ergonomics", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-posture-coach-hero.jpg"
      aboutText="Slouching at your desk again? Posture Coach uses NEO's camera to monitor your posture throughout the day and sends gentle nudges when you start to slide. It creates personalized stretching routines for your specific problem areas, tracks improvement over weeks, and even suggests ergonomic adjustments to your workspace. Your future back will thank you."
      learnsChips={[
        "Posture monitoring",
        "Desk ergonomics",
        "Stretching routines",
        "Slouch alerts",
        "Spinal alignment",
        "Standing desk timing",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Brian Kowalski",
          avatar: "",
          initials: "BK",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "February 2026",
          text: "I work from home and my back was killing me by 3 PM every day. Posture Coach showed me my monitor was four inches too low and I was leaning forward without realizing it. Raised my setup, started doing the stretching routines, and the afternoon pain is completely gone after two weeks.",
        },
        {
          name: "Tanya Richardson",
          avatar: "",
          initials: "TR",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "The slouch alerts are surprisingly non-annoying. It gives a gentle chime and a quick stretch suggestion rather than being preachy about it. I've noticed my shoulders are naturally further back now even when I'm not at my desk. The standing desk timing suggestions are a nice bonus.",
        },
        {
          name: "Lucas Ferreira",
          avatar: "",
          initials: "LF",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "December 2025",
          text: "Good free tool for anyone who sits all day. The stretching routines target exactly the areas that get tight from desk work — hip flexors, chest, upper traps. I do the five-minute routine every two hours and my chiropractor has noticed real improvement. Would pay for more advanced features if they added them.",
        },
      ]}
    />
  );
}
