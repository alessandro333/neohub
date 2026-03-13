"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PhysicalTherapyAssistantPage() {
  return (
    <SkillDetailPage
      title="Physical Therapy Assistant"
      subtitle="Guided rehab exercises with form feedback"
      rating={4.7}
      reviewCount="876"
      tags={[
        { label: "Wellness", color: "#D4DFE8" },
        { label: "Health", color: "#C8D9C4" },
      ]}
      heroImage="/images/skill-physical-therapy-assistant-hero.jpg"
      aboutText="Recovering from an injury or managing chronic pain? Physical Therapy Assistant helps NEO guide you through prescribed exercises with real-time form correction. It tracks your range of motion over time, logs pain levels, generates progress reports for your PT, and adjusts exercise difficulty as you heal. It's the accountability partner that makes sure you actually do your exercises between appointments."
      learnsChips={[
        "Exercise guidance",
        "Form correction",
        "Pain logging",
        "Range of motion",
        "Progress reports",
        "PT integration",
      ]}
      pricing={[
        { label: "Basic", price: "Free", description: "Common exercises" },
        {
          label: "Recovery",
          price: "$6.99/mo",
          description: "Custom programs + tracking",
          popular: true,
        },
        {
          label: "Clinical",
          price: "$14.99/mo",
          description: "Therapist dashboard",
        },
      ]}
      reviews={[
        {
          name: "Patricia Haynes",
          avatar: "",
          initials: "PH",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "Recovering from ACL surgery and this has been invaluable. My PT gave me exercises to do three times a day but I was only doing them once because I kept forgetting the details. Now NEO walks me through each one with form feedback. My therapist said my recovery is two weeks ahead of schedule.",
        },
        {
          name: "George Nakamura",
          avatar: "",
          initials: "GN",
          avatarColor: "#8B7B6B",
          rating: 5,
          date: "January 2026",
          text: "The progress reports are what make this special. I can show my physical therapist exactly what I've been doing between appointments — how many reps, range of motion measurements, pain levels. She's adjusted my program based on the data and recovery has been much smoother. The Clinical tier is worth every penny.",
        },
        {
          name: "Maria Santos",
          avatar: "",
          initials: "MS",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "November 2025",
          text: "Managing chronic shoulder pain and the daily exercise reminders keep me consistent. The form correction caught that I was compensating with my neck during rotator cuff exercises, which was actually making things worse. Pain has decreased from a daily 6 to a 2 over three months.",
        },
      ]}
    />
  );
}
