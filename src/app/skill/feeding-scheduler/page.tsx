"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function FeedingSchedulerPage() {
  return (
    <SkillDetailPage
      title="Feeding Scheduler"
      subtitle="Perfect portions and timing for every pet"
      rating={4.6}
      reviewCount="987"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Health",color:"#D4DFE8"}]}
      heroImage="/images/skill-feeding-scheduler-hero.jpg"
      aboutText="Overfeeding is the #1 health risk for domestic pets. Feeding Scheduler calculates perfect portions based on your pet's breed, age, weight, and activity level. NEO sends reminders, tracks consumption, adjusts for treats and supplements, and alerts you to changes in appetite that might signal health issues. Supports multiple pets with individual profiles and dietary restrictions."
      learnsChips={["Portion calculation", "Schedule reminders", "Treat tracking", "Appetite monitoring", "Multi-pet profiles", "Diet transitions"]}
      installLabel="Install — Free"
      reviews={[
        {name:"Chris B.",avatar:"",rating:5,date:"February 27, 2026",text:"My vet told me my lab was 15 pounds overweight and I had no idea how much I was overfeeding. Feeding Scheduler calculated the exact portions and within four months, he's back to a healthy weight. The treat tracking feature was eye-opening — those 'little' snacks add up fast.",initials:"CB",avatarColor:"#7B8FA1"},
        {name:"Priya N.",avatar:"",rating:4,date:"January 30, 2026",text:"Managing feeding for two dogs and a cat with different dietary needs used to be chaos. Now each pet has their own profile and NEO reminds me exactly what to feed and when. The appetite change alert caught my older dog's decreased eating before I noticed.",initials:"PN",avatarColor:"#D4A5A0"},
        {name:"Tom W.",avatar:"",rating:5,date:"March 5, 2026",text:"The diet transition feature was a lifesaver when we switched our puppy from puppy food to adult food. It gave us a gradual mixing schedule over two weeks and our dog had zero stomach issues. Simple tool but incredibly useful for multi-pet households.",initials:"TW",avatarColor:"#8B7B6B"},
      ]}
    />
  );
}
