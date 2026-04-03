import { toolkit } from "./data";
import { SectionLabel } from "./SectionLabel";

export function SkillsSection() {
  return (
    <section id="skills" className="overflow-hidden bg-[#eef4fa] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 text-center">
          <SectionLabel>Keahlian Teknis</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Skill &amp; Tools Utama</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {toolkit.map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white px-5 py-4 text-sm font-medium text-[#455362] shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
