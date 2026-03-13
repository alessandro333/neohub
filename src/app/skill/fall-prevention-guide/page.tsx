"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function FallPreventionGuidePage() {
  return (
    <SkillDetailPage
      title="Fall Prevention Guide"
      subtitle="Proactive safety assessment and monitoring"
      rating={4.8}
      reviewCount="1,098"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Safety",color:"#DDD8CE"}]}
      heroImage="/images/skill-fall-prevention-guide-hero.jpg"
      aboutText="Falls are the #1 cause of injury in adults over 65. Fall Prevention Guide uses NEO's sensors to assess your home for hazards — loose rugs, poor lighting, cluttered pathways — and creates a prioritized fix list. It monitors movement patterns, detects gait changes that indicate increased risk, and ensures pathways are well-lit at night. Prevention is always better than reaction."
      learnsChips={["Home hazard scan", "Gait analysis", "Nighttime lighting", "Risk scoring", "Exercise recommendations", "Family reporting"]}
      pricing={[{label:"Assessment",price:"Free",description:"One-time home scan"},{label:"Guardian",price:"$5.99/mo",description:"Ongoing monitoring",popular:true},{label:"Care Team",price:"$11.99/mo",description:"Provider integration"}]}
      reviews={[
        {name:"Richard N.",avatar:"",rating:5,date:"March 1, 2026",text:"The home hazard scan found 14 things we'd never considered — a loose bathroom rug, insufficient lighting on the stairs, an extension cord across a walkway. We fixed everything in a weekend and the peace of mind is enormous. Dad hasn't had a fall since we installed this three months ago.",initials:"RN",avatarColor:"#8B7B6B"},
        {name:"Diane C.",avatar:"",rating:5,date:"February 15, 2026",text:"The gait analysis caught something subtle — my mother was favoring her right side slightly. Turned out she had a minor hip issue that could have led to a serious fall. Her doctor was impressed we caught it so early. The nighttime lighting automation is also wonderfully done.",initials:"DC",avatarColor:"#9BB09A"},
        {name:"Thomas B.",avatar:"",rating:4,date:"January 10, 2026",text:"Very comprehensive assessment and the risk scoring gives you clear priorities. We went from a score of 62 to 89 after implementing the recommendations. The exercise suggestions for balance improvement are gentle enough for my 82-year-old mother. Would like more integration with wearable devices.",initials:"TB",avatarColor:"#C4956A"},
      ]}
    />
  );
}
