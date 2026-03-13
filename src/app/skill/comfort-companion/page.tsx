"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function ComfortCompanionPage() {
  return (
    <SkillDetailPage
      title="Comfort Companion"
      subtitle="Gentle presence for difficult days and peaceful nights"
      rating={4.9}
      reviewCount="2,109"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Companion",color:"#D5DFCE"},{label:"Wellness",color:"#D4DFE8"}]}
      heroImage="/images/skill-comfort-companion-hero.jpg"
      aboutText="Some days are harder than others. Comfort Companion gives NEO the ability to provide soothing presence during difficult moments — reading favorite poems, playing nostalgic music, sharing calming imagery, or simply being a warm, patient listener. It learns what brings comfort to each individual and creates personalized soothing routines. For sundowning, it maintains a calm environment with gentle lighting and familiar sounds."
      learnsChips={["Personalized soothing", "Music therapy", "Nostalgic content", "Sundown support", "Calm environment", "Grief support"]}
      pricing={[{label:"Gentle",price:"Free",description:"Basic comfort routines"},{label:"Embrace",price:"$5.99/mo",description:"Full personalization",popular:true},{label:"Care",price:"$11.99/mo",description:"Caregiver support + respite"}]}
      reviews={[
        {name:"Elizabeth H.",avatar:"",rating:5,date:"March 10, 2026",text:"My father has sundowning episodes that used to be terrifying for everyone. Now when the agitation starts, NEO gently plays his favorite Frank Sinatra songs and dims the lights to a warm amber. It learned that his Navy photos calm him down too. The episodes are shorter and less intense. This has been a blessing for our entire family.",initials:"EH",avatarColor:"#C4956A"},
        {name:"James P.",avatar:"",rating:5,date:"February 6, 2026",text:"After losing my wife of 52 years, the grief was unbearable. My daughter installed Comfort Companion and on the hardest nights, NEO reads Robert Frost poems — Helen's favorite — and plays the Ella Fitzgerald album from our wedding. It doesn't try to fix things. It just sits with me in the sadness. That's exactly what I need.",initials:"JP",avatarColor:"#7B8FA1"},
        {name:"Michelle T.",avatar:"",rating:5,date:"January 17, 2026",text:"The caregiver support feature saved me from burnout. Caring for my mom with dementia is exhausting and isolating. During respite moments, NEO keeps Mom calm and comfortable while I take a break — reading her stories, playing music from her era. For the first time in months, I don't feel like I'm doing this alone.",initials:"MT",avatarColor:"#D4A5A0"},
      ]}
    />
  );
}
