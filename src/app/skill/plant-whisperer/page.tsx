import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PlantWhispererPage() {
  return (
    <SkillDetailPage
      title="Plant Whisperer"
      subtitle="Keep every plant thriving with AI-powered care schedules."
      rating={4.6}
      reviewCount="634"
      tags={[{ label: "Garden", color: "#C8D9C4" }]}
      heroImage="/images/plant-whisperer.jpg"
      pricing={[
        {
          label: "Free",
          price: "$0",
          description: "Up to 5 plants",
        },
        {
          label: "Green",
          price: "$2.99/mo",
          description: "Unlimited plants",
          popular: true,
        },
      ]}
      aboutText="Plant Whisperer turns your NEO into a botanical expert. It monitors soil moisture, light conditions, and seasonal changes to create perfect care schedules for every plant in your home and garden."
      learnsChips={[
        "Plant species",
        "Watering habits",
        "Light conditions",
        "Seasonal cycles",
        "Soil preferences",
        "Growth patterns",
      ]}
      reviews={[
        {
          name: "Emma W.",
          avatar: "",
          initials: "EW",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "March 8, 2026",
          text: "My fiddle leaf fig is finally thriving! NEO caught that I was overwatering within the first week.",
        },
        {
          name: "James H.",
          avatar: "",
          initials: "JH",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "February 15, 2026",
          text: "Excellent for indoor plants. Outdoor garden features could use more depth.",
        },
      ]}
    />
  );
}
