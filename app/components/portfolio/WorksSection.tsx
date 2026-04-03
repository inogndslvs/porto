import { projects } from "./data";
import { ProjectCard } from "./ProjectCard";
import { SectionLabel } from "./SectionLabel";

const projectLayouts = ["md:col-span-8", "md:col-span-4 md:pt-20", "md:col-span-5", "md:col-span-7 md:pt-10"];

export function WorksSection() {
  return (
    <section id="works" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-16 flex flex-col gap-6 sm:mb-20 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel>Project Pilihan</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Karya Terbaru</h2>
        </div>
        <p className="max-w-sm leading-8 text-[#566167] md:text-right">
          Beberapa project yang menampilkan kombinasi performa, fondasi teknis yang rapi, dan
          visual yang kuat.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {projects.map((project, index) => (
          <div key={project.title} className={projectLayouts[index] ?? "md:col-span-6"}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
