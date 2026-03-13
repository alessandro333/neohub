"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function FamilyCommunicationBridgePage() {
  return (
    <SkillDetailPage
      title="Family Communication Bridge"
      subtitle="Keep families connected across distance and generations"
      rating={4.7}
      reviewCount="1,432"
      tags={[{label:"Elder Care",color:"#E8D5C0"},{label:"Family",color:"#DDD0E0"}]}
      heroImage="/images/skill-family-communication-bridge-hero.jpg"
      aboutText="Technology shouldn't be a barrier to family connection. Family Communication Bridge simplifies video calls, photo sharing, and messages for users who find smartphones overwhelming. NEO initiates calls with one voice command, displays family photos in a rotating gallery, reads messages aloud, and helps compose replies. Family members receive updates and can check in remotely. Bringing families closer, not further apart."
      learnsChips={["Simplified calls", "Photo sharing", "Message reading", "Voice commands", "Family updates", "Remote check-in"]}
      pricing={[{label:"Connected",price:"Free",description:"Voice calls + photos"},{label:"Family",price:"$4.99/mo",description:"Full communication suite",popular:true},{label:"Extended",price:"$9.99/mo",description:"Care coordination + calendar"}]}
      reviews={[
        {name:"Maria G.",avatar:"",rating:5,date:"March 5, 2026",text:"My grandmother is 89 and couldn't figure out her tablet. Now she just says 'Call Maria' and NEO connects us on video. She sees photos of her great-grandchildren on a rotating gallery and lights up every time a new one appears. Technology finally works for her instead of against her.",initials:"MG",avatarColor:"#D4A5A0"},
        {name:"Steven A.",avatar:"",rating:4,date:"February 20, 2026",text:"The message reading feature is perfect for my dad who has macular degeneration. NEO reads texts aloud and helps him dictate replies. The family update dashboard lets all six of us siblings stay coordinated on his care without bombarding him with calls. Really thoughtful design.",initials:"SA",avatarColor:"#7B8FA1"},
        {name:"Angela F.",avatar:"",rating:5,date:"January 14, 2026",text:"My parents live in another state and used to feel so isolated. Now my kids send photos and voice messages that NEO displays and reads to them throughout the day. Mom says it feels like we're right there with her. The remote check-in feature also means I can see that they're active and well.",initials:"AF",avatarColor:"#C4956A"},
      ]}
    />
  );
}
