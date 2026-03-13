"use client";

import { DollarSign, Globe, Brain } from "lucide-react";
import { MobileShell } from "@/components/shared/mobile-shell";
import { StatusBar } from "@/components/shared/status-bar";
import { BackNav } from "@/components/shared/back-nav";

const valueProps = [
  {
    icon: DollarSign,
    iconBg: "bg-accent-warm",
    title: "Earn revenue",
    description:
      "Set your own pricing — subscriptions, one-time, or free with ads.",
  },
  {
    icon: Globe,
    iconBg: "bg-accent-sage",
    title: "Reach NEO owners",
    description:
      "Growing install base of 12,000+ robots in homes worldwide.",
  },
  {
    icon: Brain,
    iconBg: "bg-accent-blush",
    title: "NEO learns from your skill",
    description:
      "Your skill improves NEO's AI — every interaction makes it smarter.",
  },
];

const demandCategories = [
  [
    { name: "Fitness", color: "bg-tag-wellness" },
    { name: "Pet care", color: "bg-tag-companion" },
    { name: "Elder care", color: "bg-tag-kitchen" },
  ],
  [
    { name: "Education", color: "bg-tag-play" },
    { name: "Security", color: "bg-tag-work" },
    { name: "Entertainment", color: "bg-tag-garden" },
  ],
];

export default function BuildPage() {
  return (
    <MobileShell>
      <StatusBar />
      <BackNav title="Build for NEO" />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-6 px-5 pb-8 pt-2">
          {/* Header section */}
          <div className="flex flex-col gap-2">
            <h1
              className="text-[24px] font-extrabold text-text-primary"
              style={{ lineHeight: 1.2 }}
            >
              {"Turn your idea into a\nNEO skill."}
            </h1>
            <p
              className="text-[14px] font-medium text-text-secondary"
              style={{ lineHeight: 1.4 }}
            >
              Join 2,400+ developers building the future of home robotics.
            </p>
          </div>

          {/* Code Editor mockup */}
          <div className="overflow-hidden rounded-lg">
            {/* Editor header */}
            <div className="flex flex-row items-center gap-2 bg-[#2C2520] px-[14px] py-[10px]">
              <div className="h-[6px] w-[6px] rounded-full bg-[#C4956A]" />
              <span className="font-mono text-[12px] text-[#FFFDFB]">
                skill.py
              </span>
            </div>
            {/* Editor body */}
            <div className="bg-[#352F2A] px-[14px] py-[12px]">
              <pre className="font-mono text-[12px] leading-relaxed">
                <span className="text-text-secondary">from </span>
                <span className="text-[#C4956A]">neo_sdk</span>
                <span className="text-text-secondary"> import </span>
                <span className="text-[#FFFDFB]">Skill, Kitchen</span>
                {"\n\n"}
                <span className="text-[#C4956A]">class </span>
                <span className="text-[#FFFDFB]">ChefTable</span>
                <span className="text-[#FFFDFB]">(Skill):</span>
                {"\n"}
                <span className="text-[#FFFDFB]">    name = </span>
                <span className="text-[#9BB09A]">{'"Chef\'s Table"'}</span>
                {"\n"}
                <span className="text-[#FFFDFB]">    version = </span>
                <span className="text-[#9BB09A]">{'"2.1.0"'}</span>
                {"\n\n"}
                <span className="text-[#FFFDFB]">    </span>
                <span className="text-[#C4956A]">async def </span>
                <span className="text-[#FFFDFB]">cook(self, recipe):</span>
                {"\n"}
                <span className="text-[#FFFDFB]">        kitchen = Kitchen.connect()</span>
                {"\n"}
                <span className="text-[#FFFDFB]">        </span>
                <span className="text-[#C4956A]">await </span>
                <span className="text-[#FFFDFB]">kitchen.preheat(recipe.temp)</span>
                {"\n"}
                <span className="text-[#FFFDFB]">        </span>
                <span className="text-[#C4956A]">return </span>
                <span className="text-[#FFFDFB]">kitchen.start(recipe)</span>
              </pre>
            </div>
          </div>

          {/* Value Props */}
          <div className="flex flex-col gap-3">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="flex flex-row items-start gap-3 rounded-md border border-border-subtle bg-card-bg p-3.5"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${prop.iconBg}`}
                >
                  <prop.icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] font-semibold text-text-primary">
                    {prop.title}
                  </span>
                  <span className="text-[12px] text-text-secondary">
                    {prop.description}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Skill categories in demand */}
          <div className="flex flex-col gap-3">
            <h2 className="text-[14px] font-semibold text-text-primary">
              Skill categories in demand
            </h2>
            <div className="flex flex-col gap-2">
              {demandCategories.map((row, i) => (
                <div key={i} className="flex flex-row flex-wrap gap-2">
                  {row.map((cat) => (
                    <span
                      key={cat.name}
                      className={`rounded-full ${cat.color} px-3 py-1.5 text-xs font-medium text-text-primary`}
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Start Building CTA */}
          <button className="w-full rounded-md bg-pill-active py-3.5 text-[14px] font-semibold text-text-on-dark">
            Start Building
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
