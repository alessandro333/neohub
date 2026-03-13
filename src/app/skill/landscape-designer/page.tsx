"use client";
import { SkillDetailPage } from "@/components/skill/skill-detail-page";

export default function LandscapeDesignerPage() {
  return (
    <SkillDetailPage
      title="Landscape Designer"
      subtitle="Visualize and plan your dream outdoor space"
      rating={4.7}
      reviewCount="678"
      tags={[
        { label: "Garden", color: "#C8D9C4" },
        { label: "Design", color: "#DDD0E0" },
      ]}
      heroImage="/images/skill-landscape-designer-hero.jpg"
      aboutText="Landscape Designer lets NEO help you reimagine your outdoor space, from a small balcony to a sprawling backyard. Upload photos of your current yard and see AI-generated visualizations of what it could become. It considers sun exposure, soil type, water drainage, and your maintenance tolerance to suggest plants and hardscaping that will actually thrive — not just look good in a magazine."
      learnsChips={[
        "Space visualization",
        "Sun mapping",
        "Drainage planning",
        "Plant selection",
        "Hardscape design",
        "Budget estimation",
      ]}
      pricing={[
        { label: "Sketch", price: "Free", description: "1 design project" },
        {
          label: "Blueprint",
          price: "$6.99/mo",
          description: "Unlimited designs + plant lists",
          popular: true,
        },
        {
          label: "Architect",
          price: "$14.99/mo",
          description: "3D renders + contractor specs",
        },
      ]}
      reviews={[
        {
          name: "Sarah Mitchell",
          avatar: "",
          initials: "SM",
          avatarColor: "#C4956A",
          rating: 5,
          date: "February 2026",
          text: "We were quoted $3,000 for a landscape design consultation. This skill helped us plan our entire front yard renovation including a native plant rain garden. The sun mapping feature was incredibly accurate and every plant it suggested has thrived.",
        },
        {
          name: "Kevin Pham",
          avatar: "",
          initials: "KP",
          avatarColor: "#7B8FA1",
          rating: 5,
          date: "January 2026",
          text: "The visualization feature is what sold me. I uploaded a photo of my bare backyard and it showed me what a Japanese-inspired garden could look like there. The budget estimation was realistic too — it even broke down costs by phase so I could tackle it over two seasons.",
        },
        {
          name: "Diana Alvarez",
          avatar: "",
          initials: "DA",
          avatarColor: "#D4A5A0",
          rating: 4,
          date: "December 2025",
          text: "Transformed my tiny apartment balcony into a real garden space. The drainage planning was essential since I'm on the third floor. It suggested self-watering planters and vertical gardens that fit perfectly. Only four stars because I wish the free tier allowed more than one project.",
        },
      ]}
    />
  );
}
