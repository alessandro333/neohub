"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function TestPrepCoachPage() {
  return (
    <SkillDetailPage
      title="Test Prep Coach"
      subtitle="Strategic preparation for standardized tests"
      rating={4.8}
      reviewCount="2,876"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "Testing", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-test-prep-coach-hero.jpg"
      aboutText="Test Prep Coach approaches standardized testing as a skill that can be systematically improved. NEO creates custom study plans based on your target test (SAT, ACT, GRE, GMAT, or professional certifications), identifies your weakest areas through diagnostic tests, and drills those areas with adaptive practice questions. It teaches test-taking strategies, manages study schedules, and tracks your predicted score improvement over time."
      learnsChips={[
        "Diagnostic testing",
        "Adaptive practice",
        "Score prediction",
        "Strategy coaching",
        "Schedule management",
        "Weak area drilling",
      ]}
      pricing={[
        { label: "Practice", price: "Free", description: "Daily questions" },
        {
          label: "Prep",
          price: "$7.99/mo",
          description: "Full study plan + diagnostics",
          popular: true,
        },
        {
          label: "Guaranteed",
          price: "$19.99/mo",
          description: "Score guarantee + live tutoring",
        },
      ]}
      reviews={[
        {
          name: "Brandon Torres",
          avatar: "",
          initials: "BT",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "I raised my SAT score by 210 points in three months. NEO identified that my reading comprehension was dragging my score down and created a targeted drill program. The test-taking strategy tips alone — like when to skip and come back — were worth it. Ended up with a 1480.",
        },
        {
          name: "Lily Chen",
          avatar: "",
          initials: "LC",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "Used this for GRE prep while working full-time. The schedule management was crucial — NEO fit study sessions around my work calendar and adjusted when I missed days. My quant score went from 155 to 167. The score prediction feature was accurate within 2 points of my actual result.",
        },
        {
          name: "Andre Williams",
          avatar: "",
          initials: "AW",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "January 2026",
          text: "Helped my daughter prepare for the ACT. The adaptive practice questions are brilliant — they get harder as you improve so you're always challenged. She went from a 26 to a 31 composite. The Guaranteed tier's live tutoring sessions filled in gaps the AI couldn't handle alone.",
        },
      ]}
    />
  );
}
