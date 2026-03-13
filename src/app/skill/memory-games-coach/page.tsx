"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MemoryGamesCoachPage() {
  return (
    <SkillDetailPage
      title="Memory Games Coach"
      subtitle="Fun cognitive exercises that sharpen the mind"
      rating={4.8}
      reviewCount="1,567"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Cognitive",color:"#DDD0E0"}]}
      heroImage="/images/skill-memory-games-coach-hero.jpg"
      aboutText="Memory Games Coach turns cognitive exercise into something you actually look forward to. NEO presents daily games — word recall, pattern matching, story retelling, calculation challenges — that adapt to your ability level and track performance over time. It celebrates improvements, never shames struggles, and provides family members with gentle, digestible progress updates. Fun first, fitness second."
      learnsChips={["Adaptive difficulty", "Daily challenges", "Pattern training", "Word recall", "Progress tracking", "Family reports"]}
      installLabel="Install — Free"
      reviews={[
        {name:"Dorothy A.",avatar:"",rating:5,date:"February 28, 2026",text:"My grandmother actually asks for her 'brain games' every morning now — she looks forward to them like the crossword puzzle she used to do. The adaptive difficulty means she's challenged but never frustrated. The word recall games have noticeably improved her conversational sharpness.",initials:"DA",avatarColor:"#9BB09A"},
        {name:"Frank T.",avatar:"",rating:5,date:"January 31, 2026",text:"The family reports are beautifully done — not clinical or scary, just gentle updates on Mom's progress. Her pattern matching scores have actually improved over three months, which her neurologist said is a really positive sign. This gives our whole family hope.",initials:"FT",avatarColor:"#8B7B6B"},
        {name:"Linda W.",avatar:"",rating:4,date:"March 4, 2026",text:"I use this myself at 72 and it makes me feel sharp, not old. The story retelling exercises are my favorite — NEO tells a short story and I retell it back. It never makes me feel bad when I miss details, just encourages me to try again. Wish there were more variety in the calculation games.",initials:"LW",avatarColor:"#C4956A"},
      ]}
    />
  );
}
