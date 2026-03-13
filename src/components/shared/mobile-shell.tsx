import type { ReactNode } from "react";

interface MobileShellProps {
  children: ReactNode;
}

export function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-cream md:bg-[#eeeae6] lg:bg-[#2a2520]">
      {/* Desktop: blurred NeoHub-inspired wallpaper */}
      <div className="pointer-events-none fixed inset-0 hidden overflow-hidden lg:block">
        <div className="absolute -left-[10%] -top-[10%] h-[60vh] w-[60vh] rounded-full bg-[#E8D5C0] opacity-30 blur-[100px]" />
        <div className="absolute -bottom-[5%] -right-[5%] h-[50vh] w-[50vh] rounded-full bg-[#C8D9C4] opacity-25 blur-[90px]" />
        <div className="absolute left-[40%] top-[30%] h-[35vh] w-[35vh] rounded-full bg-[#DDD0E0] opacity-20 blur-[80px]" />
        <div className="absolute bottom-[20%] left-[20%] h-[25vh] w-[25vh] rounded-full bg-[#C4956A] opacity-15 blur-[70px]" />
      </div>

      {/* App shell */}
      <div
        className={[
          /* Base: full-screen mobile */
          "relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-cream",
          /* Tablet (md): centered card, 680px */
          "md:mx-auto md:my-8 md:h-[min(852px,calc(100dvh-4rem))] md:max-w-[680px] md:rounded-2xl md:shadow-xl md:ring-1 md:ring-black/5",
          /* Desktop (lg): phone frame, 390px, bezel */
          "lg:max-w-[390px] lg:rounded-[44px] lg:shadow-[0_20px_60px_rgba(0,0,0,0.35)] lg:ring-[8px] lg:ring-[#1c1814]",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
