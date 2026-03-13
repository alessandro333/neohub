import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function YogaCoachPage() {
  return (
    <SkillDetailPage
      title="Yoga Coach"
      subtitle="Personalized yoga sessions adapted to your body and schedule."
      rating={4.7}
      reviewCount="891"
      tags={[{ label: "Wellness", color: "#D4DFE8" }]}
      heroImage="/images/yoga-coach.jpg"
      pricing={[
        {
          label: "Basic",
          price: "Free",
          description: "3 sessions/week",
        },
        {
          label: "Pro",
          price: "$4.99/mo",
          description: "Unlimited sessions",
          popular: true,
        },
        {
          label: "Studio",
          price: "$9.99/mo",
          description: "Live coaching",
        },
      ]}
      aboutText="Yoga Coach transforms your NEO into a mindful movement guide. It watches your form, adjusts poses to your flexibility level, and builds progressive routines that evolve with your practice."
      learnsChips={[
        "Flexibility level",
        "Preferred styles",
        "Injury history",
        "Schedule patterns",
        "Stress indicators",
        "Progress tracking",
      ]}
      reviews={[
        {
          name: "Lisa P.",
          avatar: "",
          initials: "LP",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 5, 2026",
          text: "NEO noticed my hip tightness before I even mentioned it. The modified poses were exactly what I needed.",
        },
        {
          name: "Tom K.",
          avatar: "",
          initials: "TK",
          avatarColor: "#C17C5E",
          rating: 4,
          date: "February 22, 2026",
          text: "Great for beginners. Would love more advanced flows added soon.",
        },
      ]}
    />
  );
}
