"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function WhiteboardFacilitatorPage() {
  return (
    <SkillDetailPage
      title="Whiteboard Facilitator"
      subtitle="Run structured brainstorms that produce results"
      rating={4.5}
      reviewCount="567"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Creative", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-whiteboard-facilitator-hero.jpg"
      installLabel="Install — Free"
      aboutText="Great ideas die in bad meetings. Whiteboard Facilitator gives NEO the skills of a professional facilitator — running structured brainstorm sessions, capturing ideas in real-time, grouping themes, and driving toward actionable outcomes. It knows a dozen facilitation frameworks (Six Thinking Hats, SCAMPER, Design Thinking sprints) and picks the right one for your challenge."
      learnsChips={[
        "Brainstorm frameworks",
        "Idea capture",
        "Theme grouping",
        "Decision matrices",
        "Time management",
        "Action planning",
      ]}
      reviews={[
        {
          name: "Karen O.",
          avatar: "",
          rating: 5,
          date: "1 week ago",
          text: "We used this for a product roadmap session and it was transformative. NEO picked the Six Thinking Hats framework and kept everyone on track. We generated more actionable ideas in 45 minutes than we usually do in a full-day offsite.",
          initials: "KO",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Mike D.",
          avatar: "",
          rating: 4,
          date: "2 weeks ago",
          text: "The theme grouping is surprisingly smart. It clustered 40+ post-it ideas into coherent categories that made sense to everyone. Saved us an hour of manual sorting. Great for remote teams too.",
          initials: "MD",
          avatarColor: "#C4956A",
        },
        {
          name: "Yuki T.",
          avatar: "",
          rating: 5,
          date: "1 month ago",
          text: "As a design lead, I run brainstorms weekly. This skill handles the logistics so I can focus on guiding the creative energy. The decision matrices at the end help us actually commit to ideas instead of just listing them.",
          initials: "YT",
          avatarColor: "#8B7B6B",
        },
      ]}
    />
  );
}
