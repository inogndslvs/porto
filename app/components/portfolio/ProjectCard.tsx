import Image from "next/image";
import type { Project } from "./types";
import { Tag } from "./Tag";

export function ProjectCard({ project }: { project: Project }) {
  const aspectClass =
    project.type === "wide"
      ? "aspect-[16/10]"
      : project.type === "tall"
        ? "aspect-[4/5]"
        : "aspect-square";

  const hasProjectImage = Boolean(project.imageSrc);
  const hasProjectUrl = Boolean(project.projectUrl);
  const isExternal = project.projectUrl?.startsWith("http");

  const cardContent = (
    <>
      <div
        className={`relative ${aspectClass} overflow-hidden rounded-2xl bg-gradient-to-br ${project.bg}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.12),transparent_30%)]" />

        <div className="absolute inset-0 scale-100 transition duration-500 group-hover:scale-[1.02]">
          {hasProjectImage && project.imageSrc ? (
            <>
              <Image
                src={project.imageSrc}
                alt={project.imageAlt ?? `Preview project ${project.title}`}
                fill
                className="object-cover"
                style={{ objectPosition: project.imagePosition ?? "center" }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent" />
            </>
          ) : null}

          {!hasProjectImage && project.variant === "chart" && (
            <div className="flex h-full items-end p-5 sm:p-7">
              <div className="w-full rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/70">Overview</p>
                    <h4 className="mt-1 text-lg font-semibold text-white">Revenue Snapshot</h4>
                  </div>
                  <div className="rounded-full bg-white/15 px-3 py-1 text-xs text-white">+12.4%</div>
                </div>
                <div className="flex h-28 items-end gap-2">
                  {[35, 48, 42, 68, 58, 80, 72, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-300/80 to-white/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {!hasProjectImage && project.variant === "mobile" && (
            <div className="flex h-full items-center justify-center p-5">
              <div className="flex h-[85%] w-[55%] flex-col rounded-[2rem] border border-white/20 bg-white/20 p-3 backdrop-blur-md">
                <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/40" />
                <div className="flex-1 rounded-[1.5rem] bg-white/90 p-4">
                  <div className="mb-4 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-cyan-50" />
                  <div className="space-y-2">
                    <div className="h-3 w-2/3 rounded-full bg-slate-200" />
                    <div className="h-3 w-full rounded-full bg-slate-200" />
                    <div className="h-3 w-5/6 rounded-full bg-slate-200" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {!hasProjectImage && project.variant === "cms" && (
            <div className="flex h-full items-center justify-center p-5">
              <div className="grid h-full w-full place-items-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <div className="text-center">
                  <div className="mb-3 text-4xl font-extrabold tracking-[0.2em] text-cyan-100/85">
                    CMS
                  </div>
                  <div className="text-sm uppercase tracking-[0.35em] text-white/60">
                    Platform
                  </div>
                </div>
              </div>
            </div>
          )}

          {!hasProjectImage && project.variant === "network" && (
            <div className="relative h-full w-full overflow-hidden">
              <div className="absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20" />
              <div className="absolute left-1/2 top-1/2 h-[45%] w-[45%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20" />
              <div className="absolute left-[20%] top-[35%] h-2 w-2 rounded-full bg-cyan-200/80" />
              <div className="absolute left-[35%] top-[55%] h-2 w-2 rounded-full bg-cyan-200/80" />
              <div className="absolute right-[22%] top-[28%] h-2 w-2 rounded-full bg-cyan-200/80" />
              <div className="absolute right-[30%] bottom-[24%] h-2 w-2 rounded-full bg-cyan-200/80" />
              <div className="absolute bottom-[34%] left-[44%] h-2 w-2 rounded-full bg-cyan-200/80" />
              <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 100 100" fill="none">
                <path d="M20 35C40 42 60 52 80 28" stroke="rgba(186,230,253,0.6)" strokeWidth="0.6" />
                <path d="M35 55C50 48 65 42 78 74" stroke="rgba(186,230,253,0.6)" strokeWidth="0.6" />
                <path d="M44 66C43 54 37 45 22 35" stroke="rgba(186,230,253,0.6)" strokeWidth="0.6" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-[#2a343a] transition group-hover:text-[#386668] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[#566167] sm:text-base">{project.subtitle}</p>
          {hasProjectUrl ? (
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#386668]">
              Kunjungi Website
            </p>
          ) : null}
        </div>
        <div className="hidden flex-wrap justify-end gap-2 sm:flex">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </>
  );

  if (hasProjectUrl && project.projectUrl) {
    return (
      <a
        href={project.projectUrl}
        className="group block cursor-pointer"
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        aria-label={`Buka website ${project.title}`}
      >
        {cardContent}
      </a>
    );
  }

  return <div className="group">{cardContent}</div>;
}
