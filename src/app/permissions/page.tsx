/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import {
  Thermometer,
  ShoppingCart,
  Heart,
  Camera,
  Mic,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { BackNav } from "@/components/shared/back-nav";

const permissions = [
  {
    icon: Thermometer,
    bg: "bg-tag-kitchen",
    name: "Kitchen sensors",
    description: "Monitor stove, oven temp & timers",
    defaultOn: true,
  },
  {
    icon: ShoppingCart,
    bg: "bg-tag-garden",
    name: "Grocery list & pantry",
    description: "Track ingredients & suggest recipes",
    defaultOn: true,
  },
  {
    icon: Heart,
    bg: "bg-tag-wellness",
    name: "Taste & dietary prefs",
    description: "Personalize meals to your needs",
    defaultOn: true,
  },
  {
    icon: Camera,
    bg: "bg-tag-companion",
    name: "Camera",
    description: "Identify ingredients & plating",
    defaultOn: true,
  },
  {
    icon: Mic,
    bg: "bg-tag-play",
    name: "Voice activation",
    description: "Hands-free commands while cooking",
    defaultOn: false,
  },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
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

export default function PermissionsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(permissions.map((p) => [p.name, p.defaultOn]))
  );

  const toggle = (name: string) =>
    setToggles((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <MobileShell>
      <StatusBar />
      <BackNav title="Permissions" />

      {/* Content — push button to bottom */}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 pb-6 pt-4">
        {/* Top area */}
        <div className="flex flex-col items-center gap-5">
          <img
            src="/images/perm-chefs-table-icon.jpg"
            alt="Chef's Table"
            className="h-[56px] w-[56px] rounded-lg object-cover"
          />
          <h1 className="text-center text-[18px] font-bold text-text-primary">
            Chef&apos;s Table wants access to:
          </h1>

          {/* Permission rows */}
          <div className="w-full">
            {permissions.map((perm, i) => (
              <div
                key={perm.name}
                className={`flex items-center gap-3 py-3.5 ${
                  i < permissions.length - 1
                    ? "border-b border-border-subtle"
                    : ""
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${perm.bg}`}
                >
                  <perm.icon className="h-5 w-5 text-text-primary" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[14px] font-semibold text-text-primary">
                    {perm.name}
                  </span>
                  <span className="text-[12px] text-text-secondary">
                    {perm.description}
                  </span>
                </div>
                <Toggle on={toggles[perm.name] ?? false} onToggle={() => toggle(perm.name)} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom area */}
        <div className="mt-6 flex flex-col gap-4">
          {/* Reassurance card */}
          <div className="flex items-center justify-center gap-2 rounded-md bg-warm-white px-4 py-3 text-center">
            <Shield className="h-4 w-4 shrink-0 text-text-secondary" />
            <span className="text-[12px] text-text-secondary">
              Your data stays on your NEO. 1X never sells your preferences.
            </span>
          </div>

          {/* Allow & Install button */}
          <Link
            href="/my-neo"
            className="flex w-full items-center justify-center rounded-md bg-pill-active py-3.5 text-[15px] font-semibold text-text-on-dark"
          >
            Allow & Install
          </Link>
        </div>
      </div>
    </MobileShell>
  );
}
