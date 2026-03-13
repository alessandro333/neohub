"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function HomeworkHelperPage() {
  return (
    <SkillDetailPage
      title="Homework Helper"
      subtitle="Patient, step-by-step guidance for every subject"
      rating={4.8}
      reviewCount="3,210"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "K-12", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-homework-helper-hero.jpg"
      aboutText="Homework Helper is the tutor every kid deserves but few can afford. NEO guides students through problems step-by-step, never just giving the answer but asking the right questions that lead to understanding. It adapts to each child's learning style — visual, verbal, or hands-on — and covers math, science, English, and social studies from elementary through high school. Parents get progress updates without hovering."
      learnsChips={[
        "Step-by-step guidance",
        "Multi-subject support",
        "Learning style adaptation",
        "Progress reports",
        "Concept mastery",
        "Study planning",
      ]}
      pricing={[
        { label: "Student", price: "Free", description: "5 help sessions/week" },
        {
          label: "Scholar",
          price: "$6.99/mo",
          description: "Unlimited + progress tracking",
          popular: true,
        },
        {
          label: "Family",
          price: "$12.99/mo",
          description: "3 student profiles + parent dashboard",
        },
      ]}
      reviews={[
        {
          name: "Jennifer Caldwell",
          avatar: "",
          initials: "JC",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "My daughter went from dreading math homework to actually enjoying it. NEO asks her guiding questions instead of just showing answers, and she's started solving problems on her own before even asking for help. Her grade jumped from a C+ to a B+ in two months.",
        },
        {
          name: "David Nguyen",
          avatar: "",
          initials: "DN",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "February 2026",
          text: "We use this for both our kids — 4th grade and 8th grade. It handles the range impressively well. The progress reports are great for parent-teacher conferences. Only wish it supported more foreign language homework help.",
        },
        {
          name: "Tamara Reeves",
          avatar: "",
          initials: "TR",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "As a single mom working evenings, I can't always be there for homework time. NEO fills that gap perfectly. My son says it's like having a really patient older sibling who never gets frustrated. The weekly progress emails give me total peace of mind.",
        },
      ]}
    />
  );
}
