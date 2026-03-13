"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function CatWhispererPage() {
  return (
    <SkillDetailPage
      title="Cat Whisperer"
      subtitle="Understand and bond with your feline companion"
      rating={4.7}
      reviewCount="1,876"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Behavior",color:"#DDD0E0"}]}
      heroImage="/images/skill-cat-whisperer-hero.jpg"
      aboutText="Cats are enigmatic — but they don't have to be. Cat Whisperer teaches NEO to interpret your cat's tail positions, ear movements, vocalizations, and behavior patterns. It creates enrichment plans that keep indoor cats mentally stimulated, manages multi-cat household dynamics, and helps you build trust with shy or rescued cats. Because understanding your cat is the first step to a deeper bond."
      learnsChips={["Body language decoding", "Enrichment planning", "Multi-cat harmony", "Litter box health", "Scratch training", "Trust building"]}
      pricing={[{label:"Curious",price:"Free",description:"Basic behavior guide"},{label:"Bonded",price:"$3.99/mo",description:"Full behavior + enrichment",popular:true},{label:"Whisperer",price:"$7.99/mo",description:"Health monitoring + vet prep"}]}
      reviews={[
        {name:"Samantha K.",avatar:"",rating:5,date:"March 8, 2026",text:"I adopted a feral cat six months ago and she hid under the bed for weeks. Cat Whisperer's trust-building program was a game changer — slow blinks, scent swapping, the whole protocol. She now sleeps on my lap every evening. I actually cried the first time she purred for me.",initials:"SK",avatarColor:"#D4A5A0"},
        {name:"David P.",avatar:"",rating:4,date:"February 5, 2026",text:"We have three cats and the multi-cat harmony feature really helped us understand why they were fighting. Turns out it was a resource guarding issue. After rearranging food stations and adding vertical space like NEO suggested, things calmed down significantly.",initials:"DP",avatarColor:"#C4956A"},
        {name:"Aisha M.",avatar:"",rating:5,date:"January 18, 2026",text:"The body language decoder is incredible. I had no idea my cat's slow tail swish meant she was annoyed, not happy. Now I can actually read her moods and she seems so much more relaxed around me. Our bond has genuinely deepened.",initials:"AM",avatarColor:"#9BB09A"},
      ]}
    />
  );
}
