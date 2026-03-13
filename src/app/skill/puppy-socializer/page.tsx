"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PuppySocializerPage() {
  return (
    <SkillDetailPage
      title="Puppy Socializer"
      subtitle="Build a confident, well-adjusted puppy"
      rating={4.9}
      reviewCount="1,123"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Training",color:"#DDD8CE"}]}
      heroImage="/images/skill-puppy-socializer-hero.jpg"
      aboutText="The first 16 weeks of a puppy's life shape their entire personality. Puppy Socializer creates a structured socialization checklist — new sounds, surfaces, people, animals, and environments your puppy needs to experience. NEO tracks progress, suggests safe exposure exercises, and coaches you through handling fearful reactions. It's the difference between a confident dog and one that panics at doorbells."
      learnsChips={["Socialization checklist", "Fear response coaching", "Sound desensitization", "Crate training", "Bite inhibition", "Milestone tracking"]}
      pricing={[{label:"Starter",price:"Free",description:"Basic checklist"},{label:"Confident",price:"$4.99/mo",description:"Full program + coaching",popular:true},{label:"Breeder",price:"$9.99/mo",description:"Multi-puppy + litter management"}]}
      reviews={[
        {name:"Olivia G.",avatar:"",rating:5,date:"March 11, 2026",text:"We got our Australian shepherd at 8 weeks and started Puppy Socializer immediately. The structured checklist made sure we didn't miss critical experiences during the socialization window. She's now 5 months old and completely bombproof — skateboards, vacuums, strangers, nothing phases her.",initials:"OG",avatarColor:"#C4956A"},
        {name:"Brandon W.",avatar:"",rating:5,date:"February 3, 2026",text:"The fear response coaching was incredible when our puppy freaked out at a garbage truck. Instead of avoiding loud sounds, NEO walked us through gradual sound desensitization with recorded sounds at increasing volumes. Two weeks later, garbage day is a non-event.",initials:"BW",avatarColor:"#8B7B6B"},
        {name:"Kayla R.",avatar:"",rating:5,date:"January 25, 2026",text:"As a first-time puppy owner, I had no idea how important early socialization was. The milestone tracking kept me accountable and the bite inhibition module saved my hands. My golden retriever puppy is the friendliest, most confident dog at the dog park now.",initials:"KR",avatarColor:"#9BB09A"},
      ]}
    />
  );
}
