"use client";

import { Bot, Search, Bell, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const notifications = [
  { id: 1, text: "Chef's Table updated with 12 new recipes", time: "2h ago" },
  { id: 2, text: "NEO completed your morning routine", time: "5h ago" },
  { id: 3, text: "Quest Companion: you have a game session scheduled", time: "8h ago" },
  { id: 4, text: "Garden Guide: time to water the tomatoes", time: "1d ago" },
  { id: 5, text: "New skill available: Pet Groomer", time: "2d ago" },
];

export function AppHeader() {
  const [showNotifications, setShowNotifications] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    }
    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifications]);

  return (
    <div className="relative flex items-center justify-between px-5 pb-3 pt-1">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-pill-active">
          <Bot className="h-5 w-5 text-text-on-dark" />
        </div>
        <span className="text-[22px] font-bold text-text-primary">NeoHub</span>
      </div>

      {/* Right: Action buttons */}
      <div className="flex items-center gap-3">
        <Link
          href="/search"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
        >
          <Search className="h-[18px] w-[18px] text-text-secondary" />
        </Link>
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
        >
          <Bell className="h-[18px] w-[18px] text-text-secondary" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-warm" />
        </button>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <div
          ref={panelRef}
          className="absolute right-5 top-14 z-50 w-[320px] rounded-xl border border-border-subtle bg-card-bg shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
            <span className="text-sm font-semibold text-text-primary">Notifications</span>
            <button onClick={() => setShowNotifications(false)}>
              <X className="h-4 w-4 text-text-tertiary" />
            </button>
          </div>
          <div className="max-h-[300px] overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="flex flex-col gap-0.5 border-b border-border-subtle px-4 py-3 last:border-b-0"
              >
                <span className="text-[13px] leading-snug text-text-primary">{n.text}</span>
                <span className="text-[11px] text-text-tertiary">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
