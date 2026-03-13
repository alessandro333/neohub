"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function DogTrainerPage() {
  return (
    <SkillDetailPage
      title="Dog Trainer"
      subtitle="Positive reinforcement training for any breed"
      rating={4.8}
      reviewCount="2,345"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Training",color:"#DDD8CE"}]}
      heroImage="/images/skill-dog-trainer-hero.jpg"
      aboutText="Dog Trainer turns NEO into an expert canine behaviorist that uses only positive reinforcement methods. From basic commands to advanced tricks, leash reactivity to separation anxiety — it designs custom training plans for your dog's breed, age, and temperament. NEO tracks progress, reminds you of daily training sessions, and celebrates milestones. It even recognizes your dog's body language to suggest when they need a break."
      learnsChips={["Breed-specific training", "Body language reading", "Behavior correction", "Trick progressions", "Session scheduling", "Socialization tips"]}
      pricing={[{label:"Puppy",price:"Free",description:"Basic commands"},{label:"Good Boy",price:"$4.99/mo",description:"Full behavior library",popular:true},{label:"Champion",price:"$9.99/mo",description:"1-on-1 video trainer"}]}
      reviews={[
        {name:"Marcus T.",avatar:"",rating:5,date:"March 2, 2026",text:"Our rescue pit bull was leash-reactive and it was honestly scary walking him. After three weeks following the Dog Trainer program, he can pass other dogs on the sidewalk without losing it. The breed-specific tips for bully breeds made all the difference.",initials:"MT",avatarColor:"#C4956A"},
        {name:"Jessica L.",avatar:"",rating:4,date:"February 14, 2026",text:"Really solid training plans. My golden retriever puppy learned sit, stay, and leave-it in under two weeks. Only reason for 4 stars is I wish the trick progression section had more advanced options for dogs who blow through the basics quickly.",initials:"JL",avatarColor:"#9BB09A"},
        {name:"Ryan O.",avatar:"",rating:5,date:"January 22, 2026",text:"The separation anxiety module saved us. Our beagle used to howl for hours when we left. The gradual desensitization plan was so well-structured — we saw improvement within days. NEO's daily session reminders kept us consistent, which is the hardest part of training.",initials:"RO",avatarColor:"#7B8FA1"},
      ]}
    />
  );
}
