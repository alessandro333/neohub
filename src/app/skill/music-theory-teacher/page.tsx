"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MusicTheoryTeacherPage() {
  return (
    <SkillDetailPage
      title="Music Theory Teacher"
      subtitle="Understand the language behind the music you love"
      rating={4.6}
      reviewCount="765"
      tags={[
        { label: "Education", color: "#D4DFE8" },
        { label: "Music", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-music-theory-teacher-hero.jpg"
      aboutText="Music Theory Teacher makes the abstract world of scales, chords, and harmony concrete and fun. NEO uses songs you actually listen to as teaching examples — explaining why that chord change gives you chills, what makes a melody memorable, and how rhythm patterns create groove. From reading sheet music to composing your own progressions, theory becomes a tool for creativity, not a chore."
      learnsChips={[
        "Scale patterns",
        "Chord progressions",
        "Rhythm training",
        "Ear training",
        "Composition basics",
        "Song analysis",
      ]}
      pricing={[
        { label: "Listener", price: "Free", description: "Basic theory" },
        {
          label: "Musician",
          price: "$4.99/mo",
          description: "Full course + ear training",
          popular: true,
        },
        {
          label: "Composer",
          price: "$9.99/mo",
          description: "Composition tools + feedback",
        },
      ]}
      reviews={[
        {
          name: "Derek Lawson",
          avatar: "",
          initials: "DL",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "I've played guitar for 15 years by ear and never understood why certain chord progressions sound so good. NEO analyzed my favorite songs and broke down the theory behind them. Now I'm writing my own music with actual intention instead of stumbling onto things that work.",
        },
        {
          name: "Yuki Tanaka",
          avatar: "",
          initials: "YT",
          avatarColor: "#9BB09A",
          rating: 4,
          date: "January 2026",
          text: "The ear training exercises are addictive. I went from not being able to identify intervals to nailing most of them in about six weeks. Using songs I already know as reference points was genius. Would love more jazz theory content in future updates.",
        },
        {
          name: "Naomi Clarke",
          avatar: "",
          initials: "NC",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "March 2026",
          text: "My teenage daughter is preparing for music school auditions and this has been invaluable. The composition basics module helped her write an original piece for her portfolio. NEO's feedback on her chord voicings was more helpful than some of her in-person lessons.",
        },
      ]}
    />
  );
}
