import { Signal, Wifi, BatteryFull } from "lucide-react";

export function StatusBar() {
  return (
    <div className="flex h-[62px] shrink-0 items-end justify-between px-6 pb-0 pt-4">
      <span className="text-sm font-semibold text-text-primary">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-4 w-4 text-text-primary" />
        <Wifi className="h-4 w-4 text-text-primary" />
        <BatteryFull className="h-5 w-4 text-text-primary" />
      </div>
    </div>
  );
}
