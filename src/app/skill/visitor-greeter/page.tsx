"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function VisitorGreeterPage() {
  return (
    <SkillDetailPage
      title="Visitor Greeter"
      subtitle="Smart doorbell companion with personality"
      rating={4.7}
      reviewCount="876"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Smart Home", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-visitor-greeter-hero.jpg"
      aboutText="Visitor Greeter gives NEO the role of your home's front-of-house manager. It recognizes regular visitors (family, friends, delivery drivers) and greets them by name. For strangers, it handles communication professionally — taking messages, providing instructions, or politely declining solicitors. When you're away, it creates the impression someone is home. Your doorstep, managed with warmth and security."
      learnsChips={[
        "Face recognition",
        "Custom greetings",
        "Message taking",
        "Solicitor handling",
        "Away mode",
        "Visitor log",
      ]}
      pricing={[
        { label: "Welcome", price: "Free", description: "Basic greetings" },
        {
          label: "Concierge",
          price: "$4.99/mo",
          description: "Full recognition + away mode",
          popular: true,
        },
        {
          label: "Estate",
          price: "$9.99/mo",
          description: "Multi-entrance + staff management",
        },
      ]}
      reviews={[
        {
          name: "Allison Drake",
          avatar: "",
          initials: "AD",
          avatarColor: "#D4A5A0",
          rating: 5,
          date: "March 2026",
          text: "My mother-in-law was delighted when NEO greeted her by name and told her to come right in. Meanwhile, the solicitors who used to ring our bell three times a week have completely stopped coming. NEO politely declines them and they never come back. This skill pays for itself in peace and quiet.",
        },
        {
          name: "Ian McCarthy",
          avatar: "",
          initials: "IM",
          avatarColor: "#7B8FA1",
          rating: 4,
          date: "February 2026",
          text: "The away mode is incredibly convincing. When we were on vacation for two weeks, NEO responded to every doorbell ring as if someone was home — taking messages, telling delivery drivers where to leave packages. Our pet sitter said she couldn't tell the difference from when we're actually home.",
        },
        {
          name: "Rosa Gutierrez",
          avatar: "",
          initials: "RG",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "January 2026",
          text: "The visitor log is so useful. I can see exactly who came by and when, complete with photos. When our cleaning service arrived early, NEO greeted them, let them know we'd be back in 30 minutes, and logged the visit. It's like having a receptionist for your front door.",
        },
      ]}
    />
  );
}
