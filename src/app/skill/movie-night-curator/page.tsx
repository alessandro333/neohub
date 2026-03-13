"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function MovieNightCuratorPage() {
  return (
    <SkillDetailPage
      title="Movie Night Curator"
      subtitle="Perfect film picks for any mood or group"
      rating={4.6}
      reviewCount="2,109"
      tags={[
        { label: "Play", color: "#DDD0E0" },
        { label: "Entertainment", color: "#D4A5A0" },
      ]}
      heroImage="/images/skill-movie-night-curator-hero.jpg"
      aboutText="End the endless scrolling. Movie Night Curator learns the taste of everyone in your household and finds the film that satisfies the whole group — not just the person holding the remote. It considers mood, energy level, time available, and what you've watched recently. NEO sets the ambiance (lights, volume, snack suggestions) and can even provide film trivia during credits without spoilers."
      learnsChips={[
        "Taste profiling",
        "Group consensus",
        "Mood matching",
        "Streaming search",
        "Ambiance control",
        "Watch history",
      ]}
      pricing={[
        {
          label: "Viewer",
          price: "Free",
          description: "Basic recommendations",
        },
        {
          label: "Cinephile",
          price: "$2.99/mo",
          description: "Multi-profile + ambiance",
          popular: true,
        },
        {
          label: "Director's Cut",
          price: "$5.99/mo",
          description: "Film clubs + deep analysis",
        },
      ]}
      reviews={[
        {
          name: "Emily F.",
          avatar: "",
          rating: 5,
          date: "4 days ago",
          text: "My husband and I have completely different taste in movies. This skill found our overlap and we've watched three films we both loved this month. The mood matching is eerily accurate — it knew we needed something light after a long week.",
          initials: "EF",
          avatarColor: "#D4A5A0",
        },
        {
          name: "Jason W.",
          avatar: "",
          rating: 4,
          date: "10 days ago",
          text: "The streaming search is a lifesaver. No more checking five apps to find where something is available. The ambiance control dimming the lights and setting the volume is a nice premium touch. Wish it supported more regional streaming services.",
          initials: "JW",
          avatarColor: "#7B8FA1",
        },
        {
          name: "Aisha M.",
          avatar: "",
          rating: 5,
          date: "3 weeks ago",
          text: "The group consensus feature saved movie night with six people. Everyone input their preferences and NEO found a film nobody had seen but everyone enjoyed. The credits trivia is a fun bonus that gets everyone talking after the movie.",
          initials: "AM",
          avatarColor: "#9BB09A",
        },
      ]}
    />
  );
}
