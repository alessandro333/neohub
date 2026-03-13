"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ScienceLabAssistantPage() {
  return (
    <SkillDetailPage
      title="Science Lab Assistant"
      subtitle="Safe, guided experiments with household items"
      rating={4.7}
      reviewCount="987"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "STEM", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-science-lab-assistant-hero.jpg"
      aboutText="Science Lab Assistant turns your kitchen into a laboratory. NEO guides experiments using safe, everyday household items — from building volcanoes with baking soda to growing crystals to demonstrating electricity with lemons. Each experiment includes a hypothesis, procedure, observation prompts, and a clear explanation of the science behind what happened. Safety is always the first instruction."
      learnsChips={[
        "Experiment design",
        "Safety protocols",
        "Observation prompts",
        "Scientific method",
        "Material sourcing",
        "Result documentation",
      ]}
      pricing={[
        { label: "Curious", price: "Free", description: "10 experiments" },
        {
          label: "Scientist",
          price: "$3.99/mo",
          description: "100+ experiments + tracking",
          popular: true,
        },
        {
          label: "Lab Director",
          price: "$7.99/mo",
          description: "Advanced + fair prep",
        },
      ]}
      reviews={[
        {
          name: "Rachel Forster",
          avatar: "",
          initials: "RF",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "We did the crystal growing experiment last weekend and my kids were absolutely mesmerized. NEO walked them through forming a hypothesis first, which made it educational and not just a fun activity. The safety reminders before every step gave me confidence to let them lead.",
        },
        {
          name: "James Whitfield",
          avatar: "",
          initials: "JW",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "February 2026",
          text: "Great for rainy day activities. We've done about 15 experiments so far and my 8-year-old now instinctively asks 'what do you think will happen?' before we start anything. The scientific method is becoming second nature. Upgraded to Scientist tier for the full experiment library.",
        },
        {
          name: "Sofia Hernandez",
          avatar: "",
          initials: "SH",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "My daughter used this to prepare her science fair project — a comparison of different water filtration methods using household materials. NEO helped her design the experiment, document results, and even prepare her presentation board. She won second place in the district fair!",
        },
      ]}
    />
  );
}
