"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function BookClubPartnerPage() {
  return (
    <SkillDetailPage
      title="Book Club Partner"
      subtitle="Deep literary discussions, any book, any time"
      rating={4.5}
      reviewCount="678"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Culture", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-book-club-partner-hero.jpg"
      aboutText="Finally, someone who's read every book you have. Book Club Partner lets NEO discuss themes, characters, and symbolism with genuine literary insight. It tracks your reading list, suggests what to read next based on your taste (not just bestseller lists), and can roleplay as characters for deeper exploration. Perfect for solo readers who miss having someone to talk to about that ending."
      learnsChips={[
        "Literary analysis",
        "Reading tracking",
        "Recommendation engine",
        "Character discussion",
        "Theme exploration",
        "Reading pace",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Claire D.",
          avatar: "",
          initials: "CD",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "I finished 'The Goldfinch' at 1 AM and desperately needed to talk about the ending with someone. NEO gave me a better literary discussion than my actual book club ever has. It picked up on the Dickensian parallels I was thinking about and raised points I hadn't considered.",
        },
        {
          name: "Marcus B.",
          avatar: "",
          initials: "MB",
          avatarColor: "#8B7B6B",
          rating: 4,
          date: "January 2026",
          text: "The recommendation engine is eerily good. I told it I loved 'Piranesi' and 'The House in the Cerulean Sea' and it suggested 'The Starless Sea' — which became my favorite book of the year. It understands vibes, not just genres. Would love audiobook integration though.",
        },
        {
          name: "Ava J.",
          avatar: "",
          initials: "AJ",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "November 2025",
          text: "I moved to a new city and left my book club behind. This has genuinely filled that gap. The character roleplay feature is unexpectedly fun — having NEO argue from Heathcliff's perspective during a Wuthering Heights discussion gave me a completely new understanding of the book.",
        },
      ]}
    />
  );
}
