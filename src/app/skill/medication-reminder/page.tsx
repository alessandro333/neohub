"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MedicationReminderPage() {
  return (
    <SkillDetailPage
      title="Medication Reminder"
      subtitle="Never miss a dose with gentle, persistent reminders"
      rating={4.9}
      reviewCount="3,456"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Health",color:"#C8D9C4"}]}
      heroImage="/images/skill-medication-reminder-hero.jpg"
      aboutText="Managing multiple medications is stressful and dangerous to get wrong. Medication Reminder gives NEO a pharmacist's precision with a caregiver's warmth. It tracks every medication, dose, and schedule, sends gentle voice reminders, confirms when pills are taken, and alerts family members if a dose is missed. It flags potential drug interactions and reminds you when refills are due — because no one should have to memorize a 12-medication schedule."
      learnsChips={["Dose scheduling", "Interaction checking", "Refill alerts", "Family notifications", "Confirmation tracking", "Pharmacy sync"]}
      pricing={[{label:"Basic",price:"Free",description:"Up to 5 medications"},{label:"Complete",price:"$5.99/mo",description:"Unlimited + family alerts",popular:true},{label:"Clinical",price:"$12.99/mo",description:"Provider dashboard + sync"}]}
      reviews={[
        {name:"Patricia M.",avatar:"",rating:5,date:"March 9, 2026",text:"My mother takes 9 different medications at different times of day. Before this, she was missing doses constantly and we were terrified of interactions. Now NEO reminds her gently, confirms each dose, and texts me if she misses one. The peace of mind is indescribable. Thank you for giving our family this gift.",initials:"PM",avatarColor:"#D4A5A0"},
        {name:"Robert K.",avatar:"",rating:5,date:"February 12, 2026",text:"The drug interaction checker caught a potential issue between my dad's new blood pressure medication and his existing blood thinner that even the pharmacy missed. We brought it to his doctor and they changed the prescription. This isn't just convenient — it's genuinely life-saving.",initials:"RK",avatarColor:"#C4956A"},
        {name:"Susan H.",avatar:"",rating:5,date:"January 29, 2026",text:"The refill reminders have been a godsend. My husband has early-stage dementia and used to run out of medications all the time. Now NEO tracks supply levels and reminds us three days before each prescription needs refilling. The pharmacy sync feature makes reordering effortless.",initials:"SH",avatarColor:"#9BB09A"},
      ]}
    />
  );
}
