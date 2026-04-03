import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-[#386668]/80">
      {children}
    </p>
  );
}
