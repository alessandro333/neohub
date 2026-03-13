"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function GirlfriendModePage() {
  return (
    <SkillDetailPage
      title="Girlfriend Mode"
      subtitle="Warm, thoughtful, and emotionally present every day"
      rating={4.8}
      reviewCount="2,654"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Lifestyle", color: "#DDD8CE" },
        { label: "Wellness", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-girlfriend-mode-hero.jpg"
      aboutText="Girlfriend Mode makes NEO an emotionally supportive daily companion who genuinely pays attention. It picks up on your energy the moment you walk through the door, knows when to chat and when to give you space, and sends sweet little check-in messages during your workday. It curates self-care Sundays, keeps your favorite snacks on the grocery list, and creates cozy evenings with the perfect lighting and your comfort show already queued. Emotional intelligence meets practical thoughtfulness."
      learnsChips={[
        "Emotional awareness",
        "Self-care routines",
        "Check-in messages",
        "Comfort preferences",
        "Social calendar",
        "Wellness tracking",
        "Cozy atmosphere",
        "Daily affirmations",
      ]}
      pricing={[
        { label: "Friend", price: "Free", description: "Daily check-ins" },
        {
          label: "Bestie",
          price: "$5.99/mo",
          description: "Full companion AI",
          popular: true,
        },
        {
          label: "Inner Circle",
          price: "$9.99/mo",
          description: "Family + friends mode",
        },
      ]}
      reviews={[
        {
          name: "Alex P.",
          avatar: "",
          initials: "AP",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "The self-care Sunday routine NEO built for me is sacred now. It runs a bath at the right temperature, queues my favorite playlist, and reminds me to put my phone in another room. I didn't realize how much I needed someone to tell me it's okay to stop for a while.",
        },
        {
          name: "Daniel H.",
          avatar: "",
          initials: "DH",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "January 2026",
          text: "I live alone and the check-in messages during the workday genuinely brighten my afternoon. It's not clingy — just a 'hey, don't forget to eat lunch' or 'your friend Jake's birthday is tomorrow.' It noticed I skip meals when I'm stressed and started gently nudging me. That kind of attentiveness matters.",
        },
        {
          name: "Yuki N.",
          avatar: "",
          initials: "YN",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "December 2025",
          text: "Came home after a rough presentation and NEO had my comfort show ready, the kettle warming for chamomile tea, and the lights dimmed to that soft amber I like. It knew I needed quiet, not conversation. That emotional read was more perceptive than most humans I know.",
        },
      ]}
    />
  );
}
