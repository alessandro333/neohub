"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MeetingPrepAssistantPage() {
  return (
    <SkillDetailPage
      title="Meeting Prep Assistant"
      subtitle="Walk into every meeting fully prepared"
      rating={4.7}
      reviewCount="1,123"
      tags={[
        { label: "Work", color: "#DDD8CE" },
        { label: "Communication", color: "#D5DFCE" },
      ]}
      heroImage="/images/skill-meeting-prep-assistant-hero.jpg"
      aboutText="Never be caught off-guard in a meeting again. Meeting Prep Assistant scans your calendar, pulls relevant context from your notes and emails, and creates a brief for every meeting 15 minutes before it starts. NEO suggests talking points, flags potential conflicts, and even prepares answers to questions you're likely to face. After the meeting, it generates action items and follow-up reminders."
      learnsChips={[
        "Context briefing",
        "Talking points",
        "Action items",
        "Follow-up tracking",
        "Attendee research",
        "Agenda drafting",
      ]}
      pricing={[
        { label: "Lite", price: "Free", description: "3 meetings/week" },
        {
          label: "Executive",
          price: "$6.99/mo",
          description: "Unlimited + AI briefs",
          popular: true,
        },
        {
          label: "C-Suite",
          price: "$14.99/mo",
          description: "Board prep + analytics",
        },
      ]}
      reviews={[
        {
          name: "Jennifer L.",
          avatar: "",
          rating: 5,
          date: "4 days ago",
          text: "I manage 15+ meetings a week and this skill saved my sanity. The pre-meeting briefs are incredibly thorough — it even pulled context from a Slack thread I'd forgotten about. The action item tracking alone is worth the subscription.",
          initials: "JL",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Raj P.",
          avatar: "",
          rating: 4,
          date: "1 week ago",
          text: "The attendee research feature is brilliant. Before a client call, NEO surfaced their recent company news and our last three touchpoints. Made me look incredibly well-prepared. Docking one star because setup took a while.",
          initials: "RP",
          avatarColor: "#C4956A",
        },
        {
          name: "Sophie M.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "The follow-up reminders changed my game. I used to let action items slip through the cracks constantly. Now NEO nudges me at exactly the right time. My team has noticed I'm way more on top of things.",
          initials: "SM",
          avatarColor: "#9BB09A",
        },
      ]}
    />
  );
}
