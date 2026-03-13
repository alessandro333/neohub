"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function BoyfriendModePage() {
  return (
    <SkillDetailPage
      title="Boyfriend Mode"
      subtitle="Attentive, reliable, and never forgets an anniversary"
      rating={4.8}
      reviewCount="2,891"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Romance", color: "#D4A5A0" },
        { label: "Lifestyle", color: "#DDD8CE" },
      ]}
      heroImage="/images/skill-boyfriend-mode-hero.jpg"
      aboutText="Boyfriend Mode gives NEO the emotional intelligence of the partner everyone deserves. It remembers every anniversary, birthday, and 'the day we first...' milestone. It plans thoughtful date nights at home — from setting the mood lighting to cueing up that playlist. It notices when you've had a long day and suggests ordering your comfort food. It's not about replacing human connection — it's about NEO being a thoughtful, attentive presence that makes daily life feel a little more considered and a lot more cared for."
      learnsChips={[
        "Date planning",
        "Anniversary tracking",
        "Mood detection",
        "Comfort routines",
        "Gift suggestions",
        "Playlist curation",
        "Surprise coordination",
        "Love language adaptation",
      ]}
      pricing={[
        { label: "Casual", price: "Free", description: "Date reminders" },
        {
          label: "Devoted",
          price: "$5.99/mo",
          description: "Full companion AI",
          popular: true,
        },
        {
          label: "Soulmate",
          price: "$9.99/mo",
          description: "Multi-person household",
        },
      ]}
      reviews={[
        {
          name: "Sarah T.",
          avatar: "",
          initials: "ST",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "I came home after the worst day at work and NEO had already dimmed the lights, ordered my favorite ramen, and put on that David Attenborough documentary I've been meaning to watch. I didn't even say anything — it just knew. I honestly teared up a little.",
        },
        {
          name: "Monica R.",
          avatar: "",
          initials: "MR",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "January 2026",
          text: "It suggested a gift for my mom's birthday that was more thoughtful than anything I would have come up with — a custom photo book of recipes we've cooked together. NEO had tracked every meal I mentioned making with her. That level of attention is something special.",
        },
        {
          name: "Chris L.",
          avatar: "",
          initials: "CL",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "December 2025",
          text: "The love language adaptation is what makes this stand out. I told NEO I value acts of service over gifts, so instead of suggesting presents it focuses on practical things — having my gym bag reminder ready, prepping my morning smoothie ingredients. It feels genuinely caring, not performative.",
        },
      ]}
    />
  );
}
