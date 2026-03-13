"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function GroomingAssistantPage() {
  return (
    <SkillDetailPage
      title="Grooming Assistant"
      subtitle="Keep your pet clean, comfortable, and healthy"
      rating={4.5}
      reviewCount="654"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Care",color:"#E8D5C0"}]}
      heroImage="/images/skill-grooming-assistant-hero.jpg"
      aboutText="Grooming isn't just about looking good — it's essential health care. Grooming Assistant creates breed-specific grooming schedules, walks you through techniques from nail trimming to ear cleaning, and tracks your pet's coat condition over time. NEO reminds you when it's bath day, warns about common grooming mistakes, and makes the whole process less stressful for pets who aren't fans of the brush."
      learnsChips={["Breed-specific grooming", "Nail trimming guide", "Coat assessment", "Bath scheduling", "Ear & dental care", "Stress reduction"]}
      installLabel="Install — Free"
      reviews={[
        {name:"Hannah R.",avatar:"",rating:5,date:"February 22, 2026",text:"I was paying $80 every six weeks to get my poodle groomed. Grooming Assistant taught me to do a proper trim at home with step-by-step guidance. After a couple tries, my girl looks salon-quality and she's way less stressed not having to go to the groomer.",initials:"HR",avatarColor:"#D4A5A0"},
        {name:"Mike S.",avatar:"",rating:4,date:"January 28, 2026",text:"The nail trimming guide finally gave me the confidence to clip my dog's nails myself. The tip about finding the quick on dark nails was something no YouTube video ever explained well. Only knocked a star because the cat grooming section could use more detail.",initials:"MS",avatarColor:"#8B7B6B"},
        {name:"Elena V.",avatar:"",rating:5,date:"March 1, 2026",text:"The stress reduction techniques for grooming-averse dogs are amazing. My rescue used to cower at the sight of a brush. The desensitization protocol had us doing happy brushing sessions within a month. The bath scheduling reminders also keep me on track.",initials:"EV",avatarColor:"#C4956A"},
      ]}
    />
  );
}
