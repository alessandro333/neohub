import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ChefsTablePage() {
  return (
    <SkillDetailPage
      title="Chef's Table"
      subtitle="Michelin-star cooking, trained on the world's best chefs."
      rating={4.9}
      reviewCount="2.3k"
      tags={[{ label: "Kitchen", color: "#E8D5C0" }]}
      heroImage="/images/skill-chefs-table-hero.jpg"
      pricing={[
        {
          label: "Free",
          price: "$0",
          description: "Basic recipes & techniques",
        },
        {
          label: "Pro",
          price: "$9.99/mo",
          description: "Cuisine mastery & advanced skills",
          popular: true,
        },
        {
          label: "Elite",
          price: "$19",
          description: "Live Michelin training",
        },
      ]}
      installLabel="Install Skill"
      aboutText="Chef's Table transforms your NEO into a world-class culinary assistant. Trained on techniques from over 200 Michelin-starred chefs, it handles everything from precise knife work to complex sauce reductions. NEO adapts to your dietary preferences, kitchen setup, and skill level."
      learnsChips={[
        "Your taste preferences",
        "Kitchen layout",
        "Cooking skill level",
        "Dietary restrictions",
        "Favorite cuisines",
        "Timing habits",
      ]}
      reviews={[
        {
          name: "Maria L.",
          avatar: "",
          initials: "ML",
          avatarColor: "#C4956A",
          rating: 5,
          date: "2 days ago",
          text: "My NEO made a perfect risotto last night. The technique guidance was spot-on, and it even adjusted the recipe for my gluten-free needs.",
        },
        {
          name: "James K.",
          avatar: "",
          initials: "JK",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "1 week ago",
          text: "Great skill overall. The knife technique tutorials are incredibly detailed. Would love to see more Asian cuisine content in future updates.",
        },
      ]}
    />
  );
}
