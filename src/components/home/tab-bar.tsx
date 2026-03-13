"use client";

import { House, Compass, Bot, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { icon: House, label: "HOME", href: "/" },
  { icon: Compass, label: "EXPLORE", href: "/explore" },
  { icon: Bot, label: "MY NEO", href: "/my-neo" },
  { icon: User, label: "PROFILE", href: "/profile" },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <div className="shrink-0 bg-warm-white px-5 pb-5 pt-3 shadow-[0_-2px_12px_rgba(44,37,32,0.03)]">
      <div className="flex items-stretch rounded-[36px] border border-border-subtle bg-card-bg p-1">
        {tabs.map((tab) => {
          const isActive =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-[26px] py-2.5 text-[10px] tracking-[0.5px] transition-colors ${
                isActive
                  ? "bg-pill-active font-semibold text-text-on-dark"
                  : "font-medium text-text-tertiary hover:text-text-secondary"
              }`}
            >
              <tab.icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2 : 1.5} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
