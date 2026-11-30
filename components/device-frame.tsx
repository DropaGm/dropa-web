import type { ReactNode } from "react";

/**
 * CSS device mockups. Pass a screen as children. The frame keeps a phone's
 * aspect ratio; set its width and position with className
 * (e.g. "relative w-60" or "absolute top-0 w-1/2").
 */

export function IPhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`aspect-[9/19.5] rounded-[2.6rem] bg-ink p-[9px] shadow-device ring-1 ring-white/10 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-surface">
        {/* Dynamic Island */}
        <div aria-hidden className="absolute top-2 left-1/2 z-20 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

export function AndroidFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`aspect-[9/19.5] rounded-[2rem] bg-[#27272a] p-[7px] shadow-device ring-1 ring-white/10 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-surface">
        {/* Punch-hole camera */}
        <div aria-hidden className="absolute top-2.5 left-1/2 z-20 size-3 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

/** Status bar shared by the screen mockups. */
export function StatusBar({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className={`flex h-8 items-center justify-between px-5 pt-1 text-[9px] font-semibold ${onDark ? "text-white" : "text-ink"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden>
        <span className="flex items-end gap-px">
          <span className="h-1 w-0.5 rounded-sm bg-current" />
          <span className="h-1.5 w-0.5 rounded-sm bg-current" />
          <span className="h-2 w-0.5 rounded-sm bg-current" />
        </span>
        <span className="h-2 w-3.5 rounded-[2px] border border-current p-px">
          <span className="block h-full w-2/3 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}
