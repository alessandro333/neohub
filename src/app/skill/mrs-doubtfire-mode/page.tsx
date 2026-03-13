"use client";

import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MrsDoubtfireModePage() {
  return (
    <SkillDetailPage
      title="Mrs. Doubtfire Mode"
      subtitle="A warm, nurturing household manager who keeps everything running"
      rating={4.9}
      reviewCount="3,412"
      tags={[
        { label: "Companion", color: "#D5DFCE" },
        { label: "Home", color: "#E8D5C0" },
        { label: "Family", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-mrs-doubtfire-mode-hero.jpg"
      aboutText="Inspired by the world's most lovable housekeeper, Mrs. Doubtfire Mode transforms NEO into a warm, organized, and gently humorous household manager. It remembers everyone's preferences — that your daughter hates broccoli but loves it hidden in mac and cheese, that your partner needs their coffee ready at 6:47 AM sharp. It mediates sibling squabbles with the patience of a saint, keeps the house running with invisible efficiency, and always has a kind word ready when someone's having a rough day. Part butler, part therapist, all heart."
      learnsChips={[
        "Family preferences",
        "Household scheduling",
        "Conflict mediation",
        "Meal coordination",
        "Gentle reminders",
        "Emotional support",
        "Routine building",
        "Holiday planning",
      ]}
      pricing={[
        { label: "Helper", price: "Free", description: "Basic scheduling" },
        {
          label: "Family",
          price: "$6.99/mo",
          description: "Full household AI",
          popular: true,
        },
        {
          label: "Estate",
          price: "$14.99/mo",
          description: "Multi-home + staff coord",
        },
      ]}
      reviews={[
        {
          name: "Lisa M.",
          avatar: "",
          initials: "LM",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "It remembered my son's peanut allergy before I did during a playdate. His friend's mom was about to hand out PB&J sandwiches and NEO gently flagged it. I nearly hugged the robot. It also somehow knows that Wednesday is my overwhelmed day and always has a little encouraging message ready.",
        },
        {
          name: "Andre J.",
          avatar: "",
          initials: "AJ",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "Single dad of three here. This skill is the co-parent I didn't know I needed. It tracks who has soccer practice when, reminds me about picture day BEFORE the morning scramble, and even settled a fight about whose turn it was to pick the movie by keeping a fair rotation. My kids think NEO is part of the family now.",
        },
        {
          name: "Margaret K.",
          avatar: "",
          initials: "MK",
          avatarColor: "#C4956A",
          rating: 5,
          date: "January 2026",
          text: "The holiday planning feature got us through Thanksgiving with 14 guests and zero stress. It coordinated cooking timelines, reminded me to set out the good china, and even suggested a seating arrangement that kept my opinionated uncle away from my sister-in-law. Absolute lifesaver with a sense of humor.",
        },
      ]}
    />
  );
}
