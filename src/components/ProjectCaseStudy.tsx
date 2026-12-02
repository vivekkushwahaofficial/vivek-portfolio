import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GitBranch, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ArchitectureStep = {
  label: string;
  description?: string;
  icon: LucideIcon;
};

type ProjectCaseStudyProps = {
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  image?: string;
  imageAlt?: string;
  technologies: string[];
  workflow: ArchitectureStep[];
  github?: string;
  live?: string;
  install?: string;
  variant?: "flagship" | "compact";
  flagship?: boolean;
};

function ProjectCaseStudy({
  number,
  title,
  eyebrow,
  description,
  image,
  imageAlt,
  technologies,
  workflow,
  github,
  live,
  install,
  variant,
  flagship = false,
}: ProjectCaseStudyProps) {
  const reducedMotion = useReducedMotion();
  const isFlagship =
    variant === "flagship" || (variant === undefined && flagship);

  return (
    <motion.article
      initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reducedMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full min-w-0 flex-col rounded-xl border border-white/[0.12] bg-[#080d18] p-4 transition-colors duration-300 hover:border-blue-400/35 sm:p-5"
    >
      <div className="flex min-w-0 flex-col">
        {/* Image and project title */}
        <div className="flex min-w-0 gap-3.5">
          {image && (
            <div className="w-[120px] shrink-0 overflow-hidden rounded-md border border-white/[0.12] bg-[#050914] sm:w-[160px]">
              <img
                src={image}
                alt={imageAlt ?? `${title} project preview`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] uppercase tracking-[0.16em] text-slate-500 sm:text-[10px]">
              <span className="font-mono text-blue-400">{number}</span>
              <span aria-hidden="true" className="h-px w-5 bg-blue-500/50" />
              <span>{eyebrow}</span>
            </div>

            <h3 className="mt-2 text-lg font-semibold leading-tight tracking-[-0.03em] text-white sm:text-xl">
              {title}
            </h3>
          </div>
        </div>

        {/* Full-width project description */}
        <p className="mt-2 w-full text-xs leading-5 text-slate-400 sm:text-[13px]">
          {description}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded border border-white/[0.07] px-2 py-0.5 text-[10px] text-slate-300"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="mt-4 border-t border-white/[0.07] pt-3">
        <div className="mb-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
          <Workflow size={12} className="text-blue-400" />
          Architecture
        </div>
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-slate-400">
          {workflow.map((step, index) => (
            <span
              key={`${step.label}-${index}`}
              className="inline-flex items-center gap-1.5"
            >
              <span>{step.label}</span>
              {index < workflow.length - 1 && (
                <span aria-hidden="true" className="text-slate-400">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {(github || live || install) && (
        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-3.5">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
            >
              <GitBranch size={13} />
              GitHub <ArrowUpRight size={12} />
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
          {install && (
            <a
              href={install}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
            >
              Install <ArrowUpRight size={12} />
            </a>
          )}
          {isFlagship && (
            <span className="ml-auto text-[9px] uppercase tracking-wider text-slate-400">
              Featured
            </span>
          )}
        </div>
      )}
    </motion.article>
  );
}

export default ProjectCaseStudy;
