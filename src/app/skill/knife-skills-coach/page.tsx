"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function KnifeSkillsCoachPage() {
  return (
    <SkillDetailPage
      title="Knife Skills Coach"
      subtitle="Chop, dice, and julienne with confidence"
      rating={4.5}
      reviewCount="412"
      tags={[
        { label: "Kitchen", color: "#E8D5C0" },
        { label: "Technique", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-knife-skills-coach-hero.jpg"
      aboutText="Speed and safety in the kitchen start with your blade. Knife Skills Coach uses NEO's camera to observe your technique and provide real-time feedback on grip, angle, and speed. Progress from rough chops to brunoise cuts, and learn which knife to reach for every ingredient."
      learnsChips={[
        "Grip technique",
        "Cutting speed",
        "Knife selection",
        "Sharpening schedule",
        "Safety posture",
        "Vegetable cuts",
      ]}
      installLabel="Install — Free"
      reviews={[
        {
          name: "Carlos D.",
          avatar: "",
          initials: "CD",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "February 2026",
          text: "My mise en place used to take forever because I was so slow with a knife. After two weeks of practice sessions, I can dice an onion in about 30 seconds. The grip correction alone made a huge difference — I was holding my chef's knife wrong for years.",
        },
        {
          name: "Mei L.",
          avatar: "",
          initials: "ML",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "January 2026",
          text: "Really helpful for a beginner. I was terrified of my mandoline and NEO walked me through safe technique step by step. The camera feedback is surprisingly accurate at spotting when my fingers are in a dangerous position.",
        },
        {
          name: "Greg P.",
          avatar: "",
          initials: "GP",
          avatarColor: "#C4956A",
          rating: 4,
          date: "November 2025",
          text: "Solid free skill. The sharpening reminders are a nice touch — I never realized how much a dull knife was slowing me down and making everything harder. Julienne cuts are still a work in progress but I'm getting there.",
        },
      ]}
    />
  );
}
