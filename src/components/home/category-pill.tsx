import type { LucideIcon } from "lucide-react";

interface CategoryPillProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function CategoryPill({ icon: Icon, label, active = false, onClick }: CategoryPillProps) {
  return (
    <button
      onClick={onClick}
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
