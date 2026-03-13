"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function KaraokePartnerPage() {
  return (
    <SkillDetailPage
      title="Karaoke Partner"
      subtitle="Sing your heart out with real-time scoring"
      rating={4.7}
      reviewCount="876"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Music", color: "#D4A5A0" },
      ]}
      heroImage="/images/skill-karaoke-partner-hero.jpg"
      aboutText="Karaoke Partner turns your living room into a private karaoke bar. NEO displays lyrics in sync, scores your pitch and timing in real-time, and offers vocal tips between songs. It builds playlists based on your vocal range, supports duets with multiple mic inputs, and even records your best performances. Weekly challenges and a personal scoreboard keep you coming back to the mic."
      learnsChips={[
        "Pitch scoring",
        "Lyric sync",
        "Vocal range mapping",
        "Duet mode",
        "Recording",
        "Challenge mode",
      ]}
      pricing={[
        { label: "Open Mic", price: "Free", description: "100 songs" },
        {
          label: "Star",
          price: "$4.99/mo",
          description: "Unlimited + recording",
          popular: true,
        },
        {
          label: "Superstar",
          price: "$8.99/mo",
          description: "Pro vocal coaching",
        },
      ]}
      reviews={[
        {
          name: "Jessica H.",
          avatar: "",
          rating: 5,
          date: "5 days ago",
          text: "Saturday night karaoke has become our household tradition. The vocal range mapping is surprisingly accurate — it suggested songs I never would have tried and I nailed them. The recording feature lets me track my actual improvement over time.",
          initials: "JH",
          avatarColor: "#C4956A",
        },
        {
          name: "Tyler B.",
          avatar: "",
          rating: 4,
          date: "2 weeks ago",
          text: "The pitch scoring is motivating without being discouraging. It celebrates your best moments and gently suggests where to improve. Duet mode with my roommate is hilariously fun. Song library could be bigger but it covers the essentials.",
          initials: "TB",
          avatarColor: "#8B7B6B",
        },
        {
          name: "Nina R.",
          avatar: "",
          rating: 5,
          date: "1 month ago",
          text: "The weekly challenges keep me coming back every day. I've gone from being terrified to sing in front of anyone to hosting karaoke parties. The vocal tips between songs are genuinely helpful — my pitch control has improved dramatically.",
          initials: "NR",
          avatarColor: "#D4A5A0",
        },
      ]}
    />
  );
}
