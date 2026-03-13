"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function VetSymptomCheckerPage() {
  return (
    <SkillDetailPage
      title="Vet Symptom Checker"
      subtitle="Know when to worry and when to wait"
      rating={4.8}
      reviewCount="1,654"
      tags={[{label:"Pet Care",color:"#D5DFCE"},{label:"Health",color:"#C8D9C4"}]}
      heroImage="/images/skill-vet-symptom-checker-hero.jpg"
      aboutText="Is that limp an emergency or a sore paw? Vet Symptom Checker helps you assess pet health situations calmly and accurately. Describe symptoms or show NEO via camera, and it cross-references against veterinary databases to suggest urgency levels — from 'monitor at home' to 'go to the ER now.' It never replaces a vet but helps you make informed decisions, especially at 2 AM on a Sunday."
      learnsChips={["Symptom assessment", "Urgency triage", "Breed-specific risks", "Vaccination tracking", "Vet visit prep", "Health history"]}
      pricing={[{label:"Basic",price:"Free",description:"Symptom lookup"},{label:"Guardian",price:"$5.99/mo",description:"Full triage + health log",popular:true},{label:"Veterinary",price:"$11.99/mo",description:"Vet telehealth credits"}]}
      reviews={[
        {name:"Laura H.",avatar:"",rating:5,date:"March 10, 2026",text:"At 1 AM my cat started breathing weird and I was panicking. Vet Symptom Checker calmly walked me through what to look for and flagged it as urgent — turned out she had fluid in her lungs. The ER vet said getting her in quickly made a real difference. This skill might have saved her life.",initials:"LH",avatarColor:"#C4956A"},
        {name:"James D.",avatar:"",rating:5,date:"February 19, 2026",text:"My dog was limping and I was about to rush to the emergency vet on a Saturday night. The symptom checker asked me a series of questions and determined it was likely a minor sprain — suggested rest and monitoring. Saved me a $400 ER visit. He was fine in two days.",initials:"JD",avatarColor:"#9BB09A"},
        {name:"Nina C.",avatar:"",rating:4,date:"January 12, 2026",text:"The vaccination tracking alone is worth it. I always lost track of when shots were due. The vet visit prep feature that generates a symptom summary to show your vet is brilliant — my vet actually complimented me on how organized I was. Only wish it supported more exotic pets.",initials:"NC",avatarColor:"#7B8FA1"},
      ]}
    />
  );
}
