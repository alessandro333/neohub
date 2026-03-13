"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MobilityAssistantPage() {
  return (
    <SkillDetailPage
      title="Mobility Assistant"
      subtitle="Safe movement support and exercise guidance"
      rating={4.7}
      reviewCount="1,234"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Physical Health",color:"#D4DFE8"}]}
      heroImage="/images/skill-mobility-assistant-hero.jpg"
      aboutText="Mobility Assistant helps NEO support safe, independent movement at home. It guides gentle daily exercises that maintain strength and balance, monitors gait patterns for changes that might indicate fall risk, and creates safe pathways through the home with lighting adjustments. For post-surgery recovery, it manages rehabilitation exercises and tracks progress. Independence with a safety net."
      learnsChips={["Balance exercises", "Gait monitoring", "Pathway lighting", "Strength routines", "Rehab tracking", "Safety alerts"]}
      pricing={[{label:"Active",price:"Free",description:"Basic exercises"},{label:"Independent",price:"$6.99/mo",description:"Full monitoring + exercise",popular:true},{label:"Recovery",price:"$14.99/mo",description:"Post-surgery rehab + PT sync"}]}
      reviews={[
        {name:"Margaret D.",avatar:"",rating:5,date:"March 7, 2026",text:"After my mother's hip replacement, the rehab tracking feature kept her on schedule with her physical therapy exercises at home. The gentle voice guidance made her feel supported, not bossed around. Her PT was amazed at how consistent she'd been between appointments.",initials:"MD",avatarColor:"#C4956A"},
        {name:"William R.",avatar:"",rating:4,date:"February 16, 2026",text:"The daily balance exercises have noticeably improved my father's steadiness. He used to grab furniture when turning corners and now he moves with much more confidence. The gait monitoring picked up a subtle change that turned out to be a medication side effect.",initials:"WR",avatarColor:"#7B8FA1"},
        {name:"Carol J.",avatar:"",rating:5,date:"January 8, 2026",text:"The pathway lighting feature is so thoughtful. NEO gradually increases hallway lights when my dad gets up at night, so he's never stumbling in the dark. Combined with the strength exercises, he's more independent than he's been in two years. We worried less now.",initials:"CJ",avatarColor:"#D4A5A0"},
      ]}
    />
  );
}
