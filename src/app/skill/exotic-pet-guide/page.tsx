"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ExoticPetGuidePage() {
  return (
    <SkillDetailPage
      title="Exotic Pet Guide"
      subtitle="Specialized care for reptiles, birds, and more"
      rating={4.6}
      reviewCount="432"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Specialized",color:"#DDD0E0"}]}
      heroImage="/images/skill-exotic-pet-guide-hero.jpg"
      aboutText="Your bearded dragon has very different needs than a golden retriever. Exotic Pet Guide gives NEO deep knowledge of reptiles, birds, fish, rabbits, hamsters, and other non-traditional pets. It monitors habitat conditions (temperature, humidity, UV), manages specialized diets, tracks shedding and molting cycles, and connects you with exotic vet resources in your area."
      learnsChips={["Habitat monitoring", "Species-specific diet", "Temperature control", "Shedding cycles", "Vet locator", "Enrichment activities"]}
      pricing={[{label:"Keeper",price:"Free",description:"1 species guide"},{label:"Specialist",price:"$4.99/mo",description:"All species + monitoring",popular:true},{label:"Breeder",price:"$9.99/mo",description:"Breeding programs + genetics"}]}
      reviews={[
        {name:"Alex T.",avatar:"",rating:5,date:"February 25, 2026",text:"Finally a pet tool that takes reptile care seriously. My ball python's habitat monitoring alerted me when the humidity dropped below 50% overnight — that kind of thing causes respiratory infections. The shedding cycle tracker also helps me know when to bump up humidity before a shed.",initials:"AT",avatarColor:"#7B8FA1"},
        {name:"Morgan S.",avatar:"",rating:4,date:"January 20, 2026",text:"Great for my cockatiel and African grey. The species-specific diet info is detailed and accurate — way better than the generic advice online. The enrichment suggestions keep my birds mentally stimulated. Would love to see more amphibian coverage though.",initials:"MS",avatarColor:"#D4A5A0"},
        {name:"Jordan L.",avatar:"",rating:5,date:"March 3, 2026",text:"The exotic vet locator alone is worth the subscription. Took me months to find a reptile vet when my bearded dragon got sick — this would have saved so much stress. The temperature control alerts and diet guides for my leopard gecko are incredibly specific and accurate.",initials:"JL",avatarColor:"#C4956A"},
      ]}
    />
  );
}
