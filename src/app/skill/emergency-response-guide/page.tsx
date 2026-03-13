"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function EmergencyResponseGuidePage() {
  return (
    <SkillDetailPage
      title="Emergency Response Guide"
      subtitle="Stay calm and act fast when seconds matter"
      rating={4.9}
      reviewCount="1,234"
      tags={[
        { label: "Security", color: "#DDD8CE" },
        { label: "Safety", color: "#C8D9C4" },
        { label: "Health", color: "#D4DFE8" },
      ]}
      heroImage="/images/skill-emergency-response-guide-hero.jpg"
      installLabel="Install — Free"
      aboutText="In an emergency, panic is the enemy. Emergency Response Guide gives NEO the ability to provide calm, clear, step-by-step instructions for medical emergencies, fires, natural disasters, and security threats. It automatically contacts emergency services with your address, guides you through CPR or first aid, and provides evacuation routes. It stores your household's medical information for first responders and runs quarterly preparedness drills."
      learnsChips={[
        "Emergency protocols",
        "CPR guidance",
        "Auto-dial 911",
        "Medical info storage",
        "Evacuation routes",
        "Preparedness drills",
      ]}
      reviews={[
        {
          name: "Rebecca Sloane",
          avatar: "",
          initials: "RS",
          avatarColor: "#C4956A",
          rating: 5,
          date: "March 2026",
          text: "This skill genuinely saved my father's life. He was visiting and started showing stroke symptoms. NEO immediately recognized what was happening, told me to note the time, called 911, and guided me through what to do while waiting. The paramedics said the quick response made all the difference. Everyone needs this installed.",
        },
        {
          name: "Paul Henderson",
          avatar: "",
          initials: "PH",
          avatarColor: "#9BB09A",
          rating: 5,
          date: "February 2026",
          text: "The quarterly preparedness drills are brilliant. My family now knows exactly what to do in a fire, where to meet outside, and where the emergency supplies are. My kids used to be scared of emergencies — now they feel empowered. The medical info storage feature also gave our babysitter huge peace of mind.",
        },
        {
          name: "Keiko Watanabe",
          avatar: "",
          initials: "KW",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "We live in an earthquake-prone area and this has been invaluable for peace of mind. NEO runs through earthquake response procedures with us, keeps our go-bags checklist updated, and has evacuation routes mapped for every room in the house. The fact that it's free makes it a no-brainer — every household should have this.",
        },
      ]}
    />
  );
}
