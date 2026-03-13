"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

interface BackNavProps {
  title?: string;
  subtitle?: string;
  rightActions?: ReactNode;
}

export function BackNav({ title, subtitle, rightActions }: BackNavProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between px-5 pb-2 pt-1">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-pill-bg"
        >
          <ChevronLeft className="h-5 w-5 text-text-primary" />
        </button>
        {(title || subtitle) && (
          <div className="flex flex-col gap-0.5">
            {subtitle && (
              <span className="text-xs font-medium text-text-secondary">{subtitle}</span>
            )}
            {title && (
              <span className="text-lg font-semibold text-text-primary">{title}</span>
            )}
          </div>
        )}
      </div>
      {rightActions && <div className="flex items-center gap-2">{rightActions}</div>}
    </div>
  );
}
