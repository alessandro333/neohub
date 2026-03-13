"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ReadingCoachPage() {
  return (
    <SkillDetailPage
      title="Reading Coach"
      subtitle="Build confident, enthusiastic readers at any level"
      rating={4.9}
      reviewCount="2,543"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "Literacy", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-reading-coach-hero.jpg"
      aboutText="Reading Coach meets readers exactly where they are — from children learning phonics to adults working on speed reading. NEO listens as you read aloud, gently corrects pronunciation, tracks fluency improvements, and recommends books at the perfect challenge level. For young readers, it turns reading into an adventure with character voices and comprehension games. For adults, it builds vocabulary and reading speed systematically."
      learnsChips={[
        "Phonics support",
        "Fluency tracking",
        "Comprehension games",
        "Book recommendations",
        "Speed reading",
        "Vocabulary building",
      ]}
      pricing={[
        { label: "Reader", price: "Free", description: "Basic coaching" },
        {
          label: "Bookworm",
          price: "$4.99/mo",
          description: "Full tracking + library",
          popular: true,
        },
        {
          label: "Literate",
          price: "$9.99/mo",
          description: "Family profiles + curriculum align",
        },
      ]}
      reviews={[
        {
          name: "Laura Mitchell",
          avatar: "",
          initials: "LM",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "My 6-year-old went from sounding out every word to reading full sentences fluently in just three months. The character voices make her want to keep reading — she actually asks for 'one more chapter' at bedtime now. Reading Coach made reading fun instead of frustrating.",
        },
        {
          name: "Marcus Johnson",
          avatar: "",
          initials: "MJ",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "I'm using the speed reading features as an adult and my reading speed went from 240 to 380 words per minute with better comprehension. The vocabulary builder is subtle but effective — I'm retaining new words because they come from books I'm actually reading.",
        },
        {
          name: "Priya Patel",
          avatar: "",
          initials: "PP",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "January 2026",
          text: "The book recommendations are spot-on. My son was only interested in graphic novels, but Reading Coach gradually introduced chapter books with similar themes and art styles. He's now reading Harry Potter on his own. The comprehension games keep him engaged after each chapter.",
        },
      ]}
    />
  );
}
