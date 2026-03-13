"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function HistoryStorytellerPage() {
  return (
    <SkillDetailPage
      title="History Storyteller"
      subtitle="Experience history through immersive narratives"
      rating={4.8}
      reviewCount="1,234"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "History", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-history-storyteller-hero.jpg"
      installLabel="Install — Free"
      aboutText="Dates and facts are forgettable; stories are forever. History Storyteller transforms historical events into gripping narratives told from the perspectives of people who lived them. Walk through ancient Rome with a senator, survive the Oregon Trail with a pioneer family, or witness the moon landing from mission control. NEO weaves verified history with vivid storytelling that makes the past unforgettable."
      learnsChips={[
        "Narrative history",
        "Primary sources",
        "Multiple perspectives",
        "Timeline building",
        "Era immersion",
        "Debate prompts",
      ]}
      reviews={[
        {
          name: "Thomas Eriksson",
          avatar: "",
          initials: "TE",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "March 2026",
          text: "My daughter used to say history was boring. After a week with History Storyteller, she came home from school correcting her teacher about details of the French Revolution — because she'd 'lived through it' with a Parisian baker. This is how history should be taught.",
        },
        {
          name: "Grace Okonkwo",
          avatar: "",
          initials: "GO",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "February 2026",
          text: "The multiple perspectives feature is brilliant. We explored the Civil Rights Movement from the viewpoint of a student protester, a journalist, and a local shopkeeper. It made the complexity of history real in a way textbooks never could. My whole family listens together.",
        },
        {
          name: "Henry Walsh",
          avatar: "",
          initials: "HW",
          avatarColor: "#C4956A",
          rating: 4,
          date: "January 2026",
          text: "I'm a retired history teacher and I'm genuinely impressed by the accuracy. NEO cites real primary sources and makes it clear when it's filling in narrative details versus stating documented facts. The debate prompts are excellent for critical thinking. Best free skill on the platform.",
        },
      ]}
    />
  );
}
