import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ChefsHelperPage() {
  return (
    <SkillDetailPage
      title="Chef's Helper"
      subtitle="Your personal kitchen assistant for everyday cooking."
      rating={4.9}
      reviewCount="1.2k"
      tags={[{ label: "Kitchen", color: "#E8D5C0" }]}
      heroImage="/images/chefs-helper.jpg"
      installLabel="Install — Free"
      aboutText="Chef's Helper makes everyday cooking effortless. From quick weeknight dinners to weekend experiments, your NEO guides you through recipes step by step, manages timers, and learns your family's preferences over time."
      learnsChips={[
        "Favorite meals",
        "Cooking speed",
        "Spice tolerance",
        "Family portions",
        "Allergy alerts",
        "Seasonal preferences",
      ]}
      reviews={[
        {
          name: "Maria S.",
          avatar: "",
          initials: "MS",
          avatarColor: "#A07EB5",
          rating: 5,
          date: "March 1, 2026",
          text: "Finally a skill that understands my family eats differently. NEO now knows my son is picky and makes adjustments.",
        },
        {
          name: "David R.",
          avatar: "",
          initials: "DR",
          avatarColor: "#6B9DAD",
          rating: 5,
          date: "February 28, 2026",
          text: "The timer management alone is worth it. NEO juggles multiple dishes like a pro.",
        },
      ]}
    />
  );
}
