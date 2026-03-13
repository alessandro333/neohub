"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function CognitiveExerciseTrainerPage() {
  return (
    <SkillDetailPage
      title="Cognitive Exercise Trainer"
      subtitle="Structured brain fitness programs backed by research"
      rating={4.7}
      reviewCount="876"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Cognitive",color:"#DDD0E0"},{label:"Health",color:"#D4DFE8"}]}
      heroImage="/images/skill-cognitive-exercise-trainer-hero.jpg"
      aboutText="Cognitive Exercise Trainer goes beyond games with structured, research-backed programs designed to maintain and improve cognitive function. NEO guides you through exercises targeting specific cognitive domains — working memory, processing speed, executive function, and verbal fluency. Each program adapts to your baseline and tracks improvement with clinical-grade assessments that can be shared with your doctor."
      learnsChips={["Working memory", "Processing speed", "Executive function", "Verbal fluency", "Clinical assessments", "Doctor reports"]}
      pricing={[{label:"Active Mind",price:"Free",description:"Basic exercises"},{label:"Sharp",price:"$6.99/mo",description:"Full program + tracking",popular:true},{label:"Clinical",price:"$14.99/mo",description:"Neurologist integration"}]}
      reviews={[
        {name:"Helen M.",avatar:"",rating:5,date:"February 26, 2026",text:"After my husband's mild cognitive impairment diagnosis, his neurologist recommended structured cognitive exercises. This trainer provides exactly what was prescribed. The clinical assessment reports are professional enough that his doctor uses them to track progress between visits. It's become part of his treatment plan.",initials:"HM",avatarColor:"#9BB09A"},
        {name:"Arthur W.",avatar:"",rating:4,date:"January 23, 2026",text:"I appreciate that this takes a scientific approach rather than just being brain games. The processing speed exercises have measurably improved — I can see it in the progress charts. The verbal fluency exercises are challenging but I feel sharper in conversations. Wish the interface text were a bit larger.",initials:"AW",avatarColor:"#8B7B6B"},
        {name:"Catherine R.",avatar:"",rating:5,date:"March 8, 2026",text:"My mother's doctor was genuinely impressed by the reports this generates. It tracks specific cognitive domains over time and presents the data clearly. Mom does her exercises every morning and her working memory scores have stabilized after months of decline. The research-backed approach gives us confidence this is real, not just entertainment.",initials:"CR",avatarColor:"#D4A5A0"},
      ]}
    />
  );
}
