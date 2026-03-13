"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function StemTutorPage() {
  return (
    <SkillDetailPage
      title="STEM Tutor"
      subtitle="Make science and math click with interactive learning"
      rating={4.7}
      reviewCount="1,876"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "STEM", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-stem-tutor-hero.jpg"
      aboutText="STEM Tutor transforms abstract concepts into visual, interactive experiences. NEO uses your home environment to demonstrate physics (drop a ball to explore gravity), guides hands-on experiments with kitchen supplies, and teaches coding through fun projects. It identifies knowledge gaps, builds from foundations up, and makes the 'aha moment' happen more often. Covers ages 8 to adult learners."
      learnsChips={[
        "Interactive experiments",
        "Visual explanations",
        "Coding projects",
        "Knowledge gap detection",
        "Hands-on activities",
        "Concept progression",
      ]}
      pricing={[
        { label: "Explorer", price: "Free", description: "Basic lessons" },
        {
          label: "Scientist",
          price: "$5.99/mo",
          description: "Full curriculum + experiments",
          popular: true,
        },
        {
          label: "Lab",
          price: "$11.99/mo",
          description: "Advanced projects + competition prep",
        },
      ]}
      reviews={[
        {
          name: "Patricia Kim",
          avatar: "",
          initials: "PK",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "My 10-year-old was struggling with fractions until STEM Tutor had her cut a pizza into slices and measure each piece. The hands-on approach clicked immediately. She now asks to do 'science time' after school — never thought I'd hear that.",
        },
        {
          name: "Robert Aleman",
          avatar: "",
          initials: "RA",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "February 2026",
          text: "I'm an adult learner going back to school for engineering and this has been a lifesaver for brushing up on calculus and physics. The visual explanations for derivatives finally made them intuitive. Worth every penny of the Scientist tier.",
        },
        {
          name: "Anita Sharma",
          avatar: "",
          initials: "AS",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "January 2026",
          text: "The coding projects are fantastic. My son built a simple weather app as his first project and was so proud. NEO breaks down each concept and lets him try before correcting. He's now preparing for a regional science fair with NEO's help.",
        },
      ]}
    />
  );
}
