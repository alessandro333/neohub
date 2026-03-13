"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ArtHistoryGuidePage() {
  return (
    <SkillDetailPage
      title="Art History Guide"
      subtitle="See the world through the eyes of great artists"
      rating={4.7}
      reviewCount="543"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "Art", color: "#DDD0E0" },
        { label: "Culture", color: "#E8D5C0" },
      ]}
      heroImage="/images/skill-art-history-guide-hero.jpg"
      installLabel="Install — Free"
      aboutText="Art History Guide transforms your home screen into a museum tour led by the most engaging docent you've ever met. NEO presents a new artwork each day with rich context — the artist's life, the historical moment, the technique, and why it still matters today. Explore movements from Renaissance to contemporary, zoom into brushwork details, and discover connections between artists across centuries."
      learnsChips={[
        "Movement exploration",
        "Artist biographies",
        "Technique analysis",
        "Daily artwork",
        "Museum virtual tours",
        "Style connections",
      ]}
      reviews={[
        {
          name: "Catherine Dubois",
          avatar: "",
          initials: "CD",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "The daily artwork feature has become my morning ritual. NEO doesn't just tell you about a painting — it places you in the artist's studio, explains what was happening in their life and the world around them. I visited the Met last week and surprised myself by recognizing techniques and movements everywhere.",
        },
        {
          name: "Oliver Grant",
          avatar: "",
          initials: "OG",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "February 2026",
          text: "I never thought I'd care about art history, but the way NEO draws connections between artists across centuries is fascinating. Learning that Picasso was directly responding to Velazquez, or how Japanese prints influenced the Impressionists — it's like seeing invisible threads connecting all of human creativity.",
        },
        {
          name: "Elena Rossi",
          avatar: "",
          initials: "ER",
          avatarColor: "#C4956A",
          rating: 4,
          date: "January 2026",
          text: "Wonderful for the whole family. My kids love the technique analysis — zooming into brushwork and learning how artists achieved certain effects. It's sparked a real interest in creating their own art. And it's completely free, which is incredible for this quality of content.",
        },
      ]}
    />
  );
}
