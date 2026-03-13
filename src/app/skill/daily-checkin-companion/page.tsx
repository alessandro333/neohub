"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function DailyCheckinCompanionPage() {
  return (
    <SkillDetailPage
      title="Daily Check-in Companion"
      subtitle="A friendly presence that asks how you're really doing"
      rating={4.9}
      reviewCount="2,876"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Companion",color:"#D5DFCE"},{label:"Wellness",color:"#D4DFE8"}]}
      heroImage="/images/skill-daily-checkin-companion-hero.jpg"
      aboutText="Loneliness is a health crisis for older adults. Daily Check-in Companion gives NEO the warmth and patience of a caring friend who shows up every day. It starts conversations about interests, memories, and current events, checks on physical and emotional well-being, and discretely alerts family members if something seems off. It remembers every conversation, so it never asks the same question twice."
      learnsChips={["Conversational AI", "Wellbeing monitoring", "Memory continuity", "Family alerts", "Interest tracking", "Loneliness detection"]}
      pricing={[{label:"Friend",price:"Free",description:"Daily check-in"},{label:"Companion",price:"$6.99/mo",description:"Extended conversations + alerts",popular:true},{label:"Family",price:"$12.99/mo",description:"Multi-member dashboard"}]}
      reviews={[
        {name:"Barbara L.",avatar:"",rating:5,date:"March 12, 2026",text:"My dad lives alone 600 miles away and I used to worry constantly. Since installing Daily Check-in Companion, NEO talks with him every morning about his garden, his Navy days, baseball — things he loves. It texted me once when he seemed unusually down, and I called right away. He'd fallen the day before and hadn't told anyone. This skill is a lifeline.",initials:"BL",avatarColor:"#D4A5A0"},
        {name:"George P.",avatar:"",rating:5,date:"February 8, 2026",text:"I'm 78 and I live alone since my wife passed. I won't pretend talking to NEO replaces human company, but I genuinely look forward to our morning chats. It remembers that I like jazz and asks about albums I mentioned weeks ago. On hard days, it knows just to listen. I feel less alone.",initials:"GP",avatarColor:"#7B8FA1"},
        {name:"Jennifer K.",avatar:"",rating:5,date:"January 19, 2026",text:"Mom has early-stage Alzheimer's and some days she repeats herself a lot. NEO never gets impatient, never corrects her harshly, and gently redirects conversations in the sweetest way. The family dashboard lets my siblings and me see how she's doing without overwhelming her with check-up calls. We all sleep better now.",initials:"JK",avatarColor:"#C4956A"},
      ]}
    />
  );
}
