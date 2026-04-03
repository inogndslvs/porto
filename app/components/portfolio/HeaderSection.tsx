import { Grid2X2, Menu } from "lucide-react";

export function HeaderSection() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-none bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <Grid2X2 className="h-5 w-5 text-[#386668]" />
          <span className="text-sm font-bold tracking-tight sm:text-base">ino.gndslvs</span>
        </div>

        <nav className="hidden items-center gap-4 md:flex">
          <a href="#about" className="text-sm text-[#566167] transition hover:text-[#386668]">
            About
          </a>
          <a href="#works" className="text-sm text-[#566167] transition hover:text-[#386668]">
            Works
          </a>
          <a href="#skills" className="text-sm text-[#566167] transition hover:text-[#386668]">
            Skills
          </a>
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-br from-[#386668] to-[#2c5a5b] px-5 py-2.5 text-sm font-semibold text-[#e0ffff] transition hover:opacity-95"
          >
            Contact
          </a>
        </nav>

        <button className="md:hidden" type="button" aria-label="Open menu">
          <Menu className="h-5 w-5 text-[#386668]" />
        </button>
      </div>
    </header>
  );
}
