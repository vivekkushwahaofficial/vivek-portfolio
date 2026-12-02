import { motion, useReducedMotion } from "motion/react";
import { GitBranch, ExternalLink } from "lucide-react";
import springboardCertificate from "../assets/infosys-springboard.pdf";

import ScrollReveal from "../components/ScrollReveal";
import SectionRail from "../components/SectionRail";

function Experience() {
  const reducedMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 12 },
    visible: { opacity: 1, y: 0 },
  };

  const transition = {
    duration: reducedMotion ? 0 : 0.4,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <ScrollReveal>
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="relative overflow-hidden border-t border-white/[0.06] bg-black text-white"
      >
        <SectionRail />

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          {/* Section heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            transition={transition}
            className="mb-8 sm:mb-10"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] text-blue-400 sm:text-xs">
                03
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-blue-400/50 sm:w-12"
              />
              <span className="text-[10px] uppercase tracking-[0.24em] text-slate-500 sm:text-xs">
                Experience
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-12">
              <h2
                id="experience-heading"
                className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
              >
                Building experience.
                <span className="block text-slate-500">
                  Learning by shipping.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
                Building real-world software through backend development and
                open source.
              </p>
            </div>
          </motion.div>

          {/* Compact timeline */}
          <div className="relative border-t border-white/[0.08]">
            {/* Infosys Springboard */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={reveal}
              transition={transition}
              className="grid gap-4 border-b border-white/[0.08] py-6 sm:py-8 lg:grid-cols-[160px_1fr] lg:gap-10"
            >
              <div className="flex items-center gap-3 lg:block">
                <span className="font-mono text-xs tracking-wide text-blue-400">
                  FEB — APR 2026
                </span>
                <span className="text-xs text-slate-600 lg:mt-2 lg:block">
                  Internship
                </span>
              </div>

              <div className="min-w-0">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                  Infosys Springboard · Virtual Internship 6.0
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    Java Technology Stack Intern
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Completed
                  </span>
                </div>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  Worked on the backend of the Legal Aid Matching Platform as
                  part of the internship project. The work involved implementing
                  REST API functionality, connecting application logic with
                  PostgreSQL, and supporting secure, structured data access.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Java",
                    "Spring Boot",
                    "Spring Data JPA",
                    "PostgreSQL",
                    "JWT",
                    "REST APIs",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/[0.08] px-2.5 py-1 text-[10px] text-slate-400 sm:text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={springboardCertificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 border border-blue-400/25 px-3.5 py-2 text-xs font-medium text-blue-300 transition-colors hover:border-blue-400/50 hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  View Internship Certificate
                  <ExternalLink size={13} aria-hidden="true" />
                </a>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      title: "REST API development",
                      detail:
                        "Worked with Spring Boot to build backend endpoints and connect application requests with service logic.",
                    },
                    {
                      title: "Database integration",
                      detail:
                        "Used Spring Data JPA and PostgreSQL to persist and retrieve platform data.",
                    },
                    {
                      title: "Authentication & security",
                      detail:
                        "Worked with JWT-based authentication concepts and protected API access within the project.",
                    },
                    {
                      title: "Development workflow",
                      detail:
                        "Used Git, Postman and a structured development workflow to test and maintain backend functionality.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="border border-slate-700/60 bg-[#0B1220] p-4 transition-colors duration-300 hover:border-blue-400/30"
                    >
                      <h4 className="text-sm font-medium text-slate-200">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>

            {/* GSSoC */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={reveal}
              transition={{ ...transition, delay: reducedMotion ? 0 : 0.05 }}
              className="grid gap-4 py-6 sm:py-8 lg:grid-cols-[160px_1fr] lg:gap-10"
            >
              <div className="flex items-center gap-3 lg:block">
                <span className="font-mono text-xs tracking-wide text-violet-300">
                  2026
                </span>
                <span className="text-xs text-slate-600 lg:mt-2 lg:block">
                  Open source
                </span>
              </div>

              <div className="min-w-0">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                  GirlScript Summer of Code · GSSoC 2026
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    Open Source Contributor
                  </h3>
                  <span className="border border-violet-400/20 px-2.5 py-1 text-[10px] text-violet-300 sm:text-xs">
                    AI / Agents Track
                  </span>
                </div>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  Selected as a contributor in the AI / Agents track and worked
                  with the dsaTracker project. The contribution involved
                  understanding an existing repository, making a focused code
                  change, and submitting it through the project's pull-request
                  review process.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <GitBranch size={13} className="text-violet-300" />1 PR
                    merged
                  </span>
                  <span className="h-1 w-1 rounded-full bg-slate-700" />
                  <span>Top 10% contributor recognition</span>
                </div>
              </div>
            </motion.article>
          </div>

          <div className="mt-5 flex flex-col gap-2 text-[10px] leading-5 text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
            <span>
              Backend development · Database integration · Open-source
              collaboration
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Software Engineering
            </span>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default Experience;
