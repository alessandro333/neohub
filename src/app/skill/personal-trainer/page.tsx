"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PersonalTrainerPage() {
  return (
    <SkillDetailPage
      title="Personal Trainer"
      subtitle="Custom workouts that adapt to your progress"
      rating={4.8}
      reviewCount="2,156"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Fitness", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-personal-trainer-hero.jpg"
      aboutText="Personal Trainer turns NEO into a knowledgeable, motivating fitness coach that designs workouts around your goals, equipment, and schedule. It tracks your reps, monitors form through your home camera, adjusts intensity based on recovery data, and knows when to push harder and when to back off. From bodyweight circuits to full gym programs, every session is designed for you."
      learnsChips={[
        "Form analysis",
        "Progressive overload",
        "Recovery tracking",
        "Equipment adaptation",
        "Goal programming",
        "Warm-up design",
      ]}
      pricing={[
        { label: "Fit", price: "Free", description: "3 workouts/week" },
        {
          label: "Strong",
          price: "$5.99/mo",
          description: "Unlimited + form feedback",
          popular: true,
        },
        {
          label: "Elite",
          price: "$12.99/mo",
          description: "Nutrition + periodization",
        },
      ]}
      reviews={[
        {
          name: "Jason Torres",
          avatar: "",
          initials: "JT",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "March 2026",
          text: "Cancelled my $200/month personal trainer after two weeks with this skill. The form analysis caught that I was rounding my back on deadlifts — something my human trainer never mentioned. I've added 40 pounds to my squat in three months following the progressive overload program.",
        },
        {
          name: "Aisha Johnson",
          avatar: "",
          initials: "AJ",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "As a busy mom with only dumbbells at home, I thought I couldn't get a real workout. This skill designs 30-minute sessions that leave me genuinely exhausted in the best way. The recovery tracking told me to take an extra rest day last week and I came back stronger.",
        },
        {
          name: "Stefan Kruger",
          avatar: "",
          initials: "SK",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "December 2025",
          text: "Really solid programming. It noticed my bench press was plateauing and automatically introduced variations I'd never tried — floor press, tempo reps, pause reps. Broke through the plateau within two weeks. Would love to see more mobility work integrated into warm-ups.",
        },
      ]}
    />
  );
}
