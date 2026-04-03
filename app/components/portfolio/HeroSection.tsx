import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-14 pt-20 sm:px-8 md:grid-cols-12 md:items-center md:gap-10 md:pb-20 md:pt-24"
    >
      <div className="md:col-span-7">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#2a343a] sm:text-5xl md:text-6xl">
          Halo, saya <span className="italic text-[#386668]">Ino Gndslvs</span>.
          <br className="hidden sm:block" /> Web Developer
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-[#566167] sm:text-lg">
          Saya membantu brand, personal, dan bisnis membangun pengalaman digital yang rapi secara
          visual, kuat secara teknis, dan nyaman di semua perangkat. Stack utama saya berfokus ke
          Next.js, TypeScript, dan Tailwind CSS.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#works"
            className="rounded-xl bg-gradient-to-br from-[#386668] to-[#2c5a5b] px-6 py-3 text-sm font-semibold text-[#e0ffff]"
          >
            Lihat Project
          </a>
          <a
            href="#contact"
            className="rounded-xl bg-[#d9e4ec] px-6 py-3 text-sm font-semibold text-[#455362]"
          >
            Hubungi Saya
          </a>
        </div>
      </div>

      <div className="relative md:col-span-5">
        <div className="overflow-hidden rounded-3xl bg-[#eef4fa] p-3 shadow-[0_20px_40px_rgba(42,52,58,0.06)] sm:p-4">
          <div className="relative h-[340px] overflow-hidden rounded-2xl bg-[#dbe6ee] sm:h-[400px] md:h-[430px]">
            <Image
              src="/images/profil-ino.png"
              alt="Foto profil Ino Gndslvs"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/35 to-transparent p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-white/75">Frontend Developer</p>
              <p className="mt-1 text-lg font-semibold text-white">ino.gndslvs</p>
            </div>
          </div>
        </div>

        <div className="mt-4 w-fit rounded-2xl bg-white p-4 shadow-[0_20px_40px_rgba(42,52,58,0.06)] md:absolute md:-bottom-4 md:-left-5">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#566167]">Status Saat Ini</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#386668]" />
            <span className="font-semibold text-[#2a343a]">Open for new projects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
