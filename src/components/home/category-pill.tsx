import type { LucideIcon } from "lucide-react";

interface CategoryPillProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

export function CategoryPill({ icon: Icon, label, active = false }: CategoryPillProps) {
  return (
    <button
      className={`flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
        active
          ? "border-transparent bg-pill-active text-text-on-dark"
          : "border-border-subtle bg-warm-white text-text-primary hover:bg-pill-bg"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
