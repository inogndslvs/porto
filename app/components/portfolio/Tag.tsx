import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-[#d5e4f7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#455362]">
      {children}
    </span>
  );
}
