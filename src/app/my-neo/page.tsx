/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { Settings, Pause, Play, MapPin, RotateCcw } from "lucide-react";
import Link from "next/link";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { TabBar } from "@/components/home/tab-bar";

type NeoStatus = "active" | "paused" | "restarting";

const skillsData = [
  {
    name: "Chef's Table",
    icon: "/images/icon-chefs-table.jpg",
    tier: "Pro · Subscription",
    lastUsed: "Last used 2h ago",
    defaultOn: true,
    href: "/skill/chefs-table",
  },
  {
    name: "Quest Companion",
    icon: "/images/icon-quest-companion.jpg",
    tier: "Free",
    lastUsed: "Last used 5h ago",
    defaultOn: true,
    href: "/skill/chefs-table",
  },
  {
    name: "Morning Routine",
    icon: "/images/icon-morning-routine.jpg",
    tier: "Free",
    lastUsed: "Last used 12h ago",
    defaultOn: true,
    href: null,
  },
  {
    name: "Garden Guide",
    icon: "/images/icon-garden-guide.jpg",
    tier: "Purchased · $8.99",
    lastUsed: "Last used 3d ago",
    defaultOn: false,
    href: null,
  },
];

function Toggle({
  on,
  onToggle,
}: {
  on: boolean;
  onToggle?: () => void;
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle?.();
      }}
      className={`relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors ${
        on ? "bg-pill-active" : "bg-pill-bg"
      }`}
    >
      <div
        className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-transform ${
          on ? "left-[21px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

export default function MyNeoPage() {
  const [neoStatus, setNeoStatus] = useState<NeoStatus>("active");
  const [showToast, setShowToast] = useState(false);
  const [skillToggles, setSkillToggles] = useState<Record<string, boolean>>({
    "Chef's Table": true,
    "Quest Companion": true,
    "Morning Routine": true,
    "Garden Guide": false,
  });

  // Auto-dismiss toast after 3 seconds
  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(timer);
  }, [showToast]);

  const handlePause = () => {
    setNeoStatus((prev) => (prev === "active" ? "paused" : "active"));
  };

  const handleLocate = () => {
    setShowToast(true);
  };

  const handleRestart = () => {
    setNeoStatus("restarting");
    setTimeout(() => setNeoStatus("active"), 2000);
  };

  const toggleSkill = (name: string) => {
    setSkillToggles((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const activeCount = Object.values(skillToggles).filter(Boolean).length;

  // Status display values
  const statusDotColor =
    neoStatus === "active"
      ? "#9BB09A"
      : neoStatus === "paused"
        ? "#B5A99B"
        : "#C4956A";

  const statusText =
    neoStatus === "active"
      ? "Active · Kitchen mode"
      : neoStatus === "paused"
        ? "Paused · Standing by"
        : "Restarting NEO... · Est. 12 seconds";

  const PauseIcon = neoStatus === "paused" ? Play : Pause;
  const pauseLabel = neoStatus === "paused" ? "Resume" : "Pause";

  return (
    <MobileShell>
      <StatusBar />

      {/* Nav bar */}
      <div className="flex items-center justify-between px-5 pb-2 pt-1">
        <h1 className="text-[20px] font-bold text-text-primary">My NEO</h1>
        <Link
          href="/profile?tab=settings"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
        >
          <Settings className="h-5 w-5 text-text-primary" />
        </Link>
      </div>

      {/* Scrollable content */}
      <div className="relative flex-1 overflow-y-auto">
        <div className="flex flex-col gap-6 px-5 pb-6 pt-2">
          {/* NEO Status Card */}
          <div className="rounded-xl border border-border-subtle bg-card-bg p-6 shadow-sm">
            <div className="flex flex-col items-center gap-3">
              <img
                src="/images/neo-avatar.jpg"
                alt="NEO avatar"
                className="h-[100px] w-[100px] rounded-full object-cover"
              />
              <h2 className="text-[16px] font-bold text-text-primary">
                Alessandro&apos;s NEO
              </h2>
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: statusDotColor }}
                />
                <span className="text-[12px] text-text-secondary">
                  {statusText}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                onClick={handlePause}
                className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-card-bg px-4 py-2 transition-all duration-150 hover:scale-105 hover:shadow-md active:scale-95"
              >
                <PauseIcon className="h-4 w-4 text-text-primary" />
                <span className="text-[13px] font-medium text-text-primary">
                  {pauseLabel}
                </span>
              </button>
              <button
                onClick={handleLocate}
                className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-card-bg px-4 py-2 transition-all duration-150 hover:scale-105 hover:shadow-md active:scale-95"
              >
                <MapPin className="h-4 w-4 text-text-primary" />
                <span className="text-[13px] font-medium text-text-primary">
                  Locate
                </span>
              </button>
              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 rounded-full border border-border-subtle bg-card-bg px-4 py-2 transition-all duration-150 hover:scale-105 hover:shadow-md active:scale-95"
              >
                <RotateCcw className="h-4 w-4 text-text-primary" />
                <span className="text-[13px] font-medium text-text-primary">
                  Restart
                </span>
              </button>
            </div>
          </div>

          {/* Installed Skills */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-semibold text-text-primary">
                Installed Skills
              </h3>
              <span className="text-[13px] text-text-secondary">
                {activeCount} active
              </span>
            </div>

            <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-col">
            {skillsData.map((skill) => {
              const isOn = skillToggles[skill.name] ?? false;

              const content = (
                <div className="flex items-center gap-3 rounded-md border border-border-subtle bg-card-bg p-3.5">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="h-[44px] w-[44px] rounded-sm object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[14px] font-semibold text-text-primary">
                      {skill.name}
                    </span>
                    <span className="text-[12px] text-text-secondary">
                      {skill.tier}
                    </span>
                    <span className="text-[11px] text-text-tertiary">
                      {skill.lastUsed}
                    </span>
                  </div>
                  <Toggle
                    on={isOn}
                    onToggle={() => toggleSkill(skill.name)}
                  />
                </div>
              );

              if (skill.href) {
                return (
                  <Link key={skill.name} href={skill.href}>
                    {content}
                  </Link>
                );
              }

              return <div key={skill.name}>{content}</div>;
            })}
            </div>
          </div>

          {/* Storage & Memory */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-semibold text-text-primary">
                Storage & Memory
              </h3>
              <span className="text-[13px] text-text-secondary">
                2.4 GB / 8 GB
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-[10px] w-full overflow-hidden rounded-full bg-pill-bg">
              <div className="flex h-full">
                <div
                  className="h-full bg-accent-warm"
                  style={{ width: "22.5%" }}
                />
                <div
                  className="h-full bg-accent-sage"
                  style={{ width: "5%" }}
                />
              </div>
            </div>

            {/* Breakdown */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-warm" />
                <span className="text-[11px] text-text-secondary">
                  Skills 1.8 GB
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-sage" />
                <span className="text-[11px] text-text-secondary">
                  Memory 0.4 GB
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-border-subtle" />
                <span className="text-[11px] text-text-secondary">
                  Free 5.2 GB
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Locate toast — top of page, sage green */}
      <div
        className={`absolute left-0 right-0 top-0 z-50 flex justify-center transition-all duration-300 ${
          showToast
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <div className="flex w-full items-center justify-center gap-2 bg-accent-sage px-5 py-3 shadow-md">
          <MapPin className="h-4 w-4 text-white" />
          <span className="text-sm font-semibold text-white">
            NEO is in the Kitchen
          </span>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="shrink-0">
        <TabBar />
      </div>
    </MobileShell>
  );
}
