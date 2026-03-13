/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Download, CheckCircle, RefreshCw, ShoppingBag } from "lucide-react";
import { StatusBar } from "@/components/shared/status-bar";
import { MobileShell } from "@/components/shared/mobile-shell";
import { TabBar } from "@/components/home/tab-bar";

/* ------------------------------------------------------------------ */
/*  Toggle                                                             */
/* ------------------------------------------------------------------ */
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors ${
        on ? "bg-pill-active" : "bg-pill-bg"
      }`}
    >
      <span
        className={`absolute top-[3px] h-5 w-5 rounded-full bg-white shadow transition-transform ${
          on ? "left-[21px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const tabs = ["Activity", "Settings", "Wishlist"] as const;
type Tab = (typeof tabs)[number];

const activities = [
  { icon: Download, text: "Installed Chef\u2019s Table", time: "2h ago" },
  { icon: CheckCircle, text: "Completed morning routine", time: "12h ago" },
  { icon: RefreshCw, text: "Updated Quest Companion", time: "1d ago" },
  { icon: ShoppingBag, text: "Purchased Garden Guide", time: "3d ago" },
];

const wishlistItems = [
  { name: "Pet Groomer", price: "$6.99", image: "/images/cat-petcare.jpg" },
  { name: "Home Security", price: "$12.99/mo", image: "/images/cat-security.jpg" },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function ProfilePageWrapper() {
  return (
    <Suspense>
      <ProfilePage />
    </Suspense>
  );
}

function ProfilePage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab: Tab = tabParam === "settings" ? "Settings" : tabParam === "wishlist" ? "Wishlist" : "Activity";
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);

  useEffect(() => {
    if (tabParam === "settings") setActiveTab("Settings");
    else if (tabParam === "wishlist") setActiveTab("Wishlist");
  }, [tabParam]);

  const [notifications, setNotifications] = useState(true);
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [shareData, setShareData] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <MobileShell>
      <StatusBar />

      {/* Nav bar */}
      <div className="flex items-center justify-between px-5 pb-2 pt-1">
        <h1 className="text-[20px] font-bold text-text-primary">Profile</h1>
      </div>

      {/* Scrollable content */}
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6">
        {/* Profile Card */}
        <div className="flex flex-col items-center gap-4 rounded-xl border border-border-subtle bg-card-bg p-6 shadow">
          {/* Avatar */}
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-warm">
            <span className="text-2xl font-bold text-text-on-dark">AF</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <h2 className="text-[18px] font-bold text-text-primary">
              Alessandro Fard
            </h2>
            <p className="text-[12px] text-text-secondary">
              NEO Owner since January 2026
            </p>
          </div>

          {/* Stats Row */}
          <div className="flex w-full items-center justify-evenly pt-2">
            {[
              { value: "4", label: "Skills" },
              { value: "2", label: "Subscriptions" },
              { value: "1", label: "Purchase" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-[20px] font-bold text-text-primary">
                  {stat.value}
                </span>
                <span className="text-[11px] text-text-secondary">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border-subtle">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-2 text-center text-sm ${
                activeTab === tab
                  ? "border-b-2 border-accent-warm font-semibold text-text-primary"
                  : "text-text-tertiary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "Activity" && (
          <div className="flex flex-col gap-1">
            {activities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-3 py-2"
                >
                  <Icon className="h-5 w-5 shrink-0 text-text-tertiary" />
                  <span className="flex-1 text-sm text-text-primary">
                    {item.text}
                  </span>
                  <span className="text-xs text-text-tertiary">
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "Settings" && (
          <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-x-8 lg:flex lg:flex-col">
            {[
              { label: "Push Notifications", on: notifications, toggle: () => setNotifications((v) => !v) },
              { label: "Auto-update Skills", on: autoUpdate, toggle: () => setAutoUpdate((v) => !v) },
              { label: "Share Usage Data", on: shareData, toggle: () => setShareData((v) => !v) },
              { label: "Dark Mode", on: darkMode, toggle: () => setDarkMode((v) => !v) },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-[14px] text-text-primary">
                  {item.label}
                </span>
                <Toggle on={item.on} onToggle={item.toggle} />
              </div>
            ))}
          </div>
        )}

        {activeTab === "Wishlist" && (
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-col">
            {wishlistItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-xl border border-border-subtle bg-card-bg p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold text-text-primary">
                    {item.name}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {item.price}
                  </span>
                </div>
                <button className="rounded-full bg-accent-warm px-4 py-1.5 text-xs font-semibold text-text-on-dark">
                  Get
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tab Bar */}
      <div className="shrink-0">
        <TabBar />
      </div>
    </MobileShell>
  );
}
