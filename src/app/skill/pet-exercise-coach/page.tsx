"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function PetExerciseCoachPage() {
  return (
    <SkillDetailPage
      title="Pet Exercise Coach"
      subtitle="Keep your pet active, fit, and mentally sharp"
      rating={4.6}
      reviewCount="789"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Fitness",color:"#D4DFE8"}]}
      heroImage="/images/skill-pet-exercise-coach-hero.jpg"
      aboutText="A tired pet is a happy pet. Pet Exercise Coach designs daily activity plans based on your pet's breed, age, and energy level. For dogs: walking routes, fetch games, agility exercises. For cats: interactive play sessions, puzzle feeders, climbing challenges. NEO tracks activity levels, adjusts for weather, and ensures your pet is getting enough physical and mental stimulation."
      learnsChips={["Activity planning", "Energy matching", "Indoor exercises", "Weather adaptation", "Play tracking", "Mental stimulation"]}
      pricing={[{label:"Active",price:"Free",description:"Basic plans"},{label:"Athletic",price:"$3.99/mo",description:"Full tracking + routines",popular:true},{label:"Agility",price:"$7.99/mo",description:"Competition training"}]}
      reviews={[
        {name:"Kevin J.",avatar:"",rating:5,date:"March 6, 2026",text:"My border collie was destroying furniture out of boredom. Pet Exercise Coach identified that she needed way more mental stimulation than physical. The puzzle feeder recommendations and scent work exercises completely transformed her behavior. She's tired and happy now.",initials:"KJ",avatarColor:"#9BB09A"},
        {name:"Sarah M.",avatar:"",rating:4,date:"February 10, 2026",text:"Love the weather adaptation feature. On rainy days, NEO suggests indoor activities that actually tire out my husky — not an easy feat. The walking route suggestions are great too. Would love to see integration with fitness trackers for dogs.",initials:"SM",avatarColor:"#7B8FA1"},
        {name:"Daniel F.",avatar:"",rating:5,date:"January 15, 2026",text:"I got this mainly for my cat and was skeptical, but the interactive play sessions are so well designed. Specific toy recommendations, timing for play bursts, and puzzle feeder difficulty progressions. My 10-year-old tabby is more active now than she's been in years.",initials:"DF",avatarColor:"#D4A5A0"},
      ]}
    />
  );
}
