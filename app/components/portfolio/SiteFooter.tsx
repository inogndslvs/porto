export function SiteFooter() {
  return (
    <footer className="border-none px-5 pb-8 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-3xl bg-white px-6 py-6 text-sm text-[#566167] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[#2a343a]">ino.gndslvs</p>
          <p className="mt-1">© 2026 ino.gndslvs. Dibangun dengan Next.js dan Tailwind CSS.</p>
        </div>
        <a
          href="#about"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#386668] text-[#e0ffff]"
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
        >
          ↑
        </a>
      </div>
    </footer>
  );
}
