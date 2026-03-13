import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function StoryTimePage() {
  return (
    <SkillDetailPage
      title="Story Time"
      subtitle="Interactive storytelling that adapts to your child's imagination."
      rating={4.8}
      reviewCount="1.5k"
      tags={[{ label: "Play", color: "#DDD0E0" }]}
      heroImage="/images/story-time.jpg"
      installLabel="Install — Free"
      aboutText="Story Time brings imagination to life. Your NEO becomes a master storyteller, creating personalized adventures featuring your child's favorite characters, themes, and moral lessons. Stories adapt in real-time based on your child's reactions and choices."
      learnsChips={[
        "Age appropriate",
        "Favorite themes",
        "Attention span",
        "Vocabulary level",
        "Moral preferences",
        "Character favorites",
      ]}
      reviews={[
        {
          name: "Rachel M.",
          avatar: "",
          initials: "RM",
          avatarColor: "#A07EB5",
          rating: 5,
          date: "March 2, 2026",
          text: "My daughter asks for NEO stories every night now. It even remembers her favorite dragon character across sessions.",
        },
        {
          name: "Chris B.",
          avatar: "",
          initials: "CB",
          avatarColor: "#6B9DAD",
          rating: 5,
          date: "February 19, 2026",
          text: "The way it adjusts story complexity based on my 4-year-old vs 7-year-old is remarkable.",
        },
      ]}
    />
  );
}
