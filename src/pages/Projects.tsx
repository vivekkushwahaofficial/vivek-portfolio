import codesyncvaultImage from "../assets/project/codesyncvault.png";
import legalmatchproImage from "../assets/project/legalmatchpro.png";
import peernexusImage from "../assets/project/peernexus.png";
import framehostImage from "../assets/project/framehost.png";

import { Code2, GitBranch, Globe, LockKeyhole, Server } from "lucide-react";

import ScrollReveal from "../components/ScrollReveal";
import ProjectCaseStudy from "../components/ProjectCaseStudy";
import SectionRail from "../components/SectionRail";

function Projects() {
  return (
    <ScrollReveal>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="relative overflow-hidden bg-[#020308] py-12 text-white sm:py-16 lg:py-20"
      >
        <SectionRail />
        {/* =====================================================
            Background
            ===================================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute left-1/2 top-20 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-500/[0.025] blur-3xl sm:top-24 sm:h-80 sm:w-80" />

          <div className="absolute bottom-24 right-0 h-48 w-48 rounded-full bg-purple-500/[0.018] blur-3xl sm:bottom-32 sm:h-64 sm:w-64" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* =====================================================
              Header
              ===================================================== */}

          <div className="mb-8 flex scroll-mt-32 flex-col justify-between gap-5 border-b border-white/[0.07] pb-7 sm:mb-10 sm:gap-7 sm:pb-8 lg:mb-12 lg:flex-row lg:items-end lg:pb-10">
            <div className="min-w-0">
              {/* Section marker */}

              <div className="mb-3.5 flex items-center gap-3 sm:mb-4 sm:gap-4">
                <span className="font-mono text-[10px] text-blue-400 sm:text-xs">
                  06
                </span>

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-blue-500/60 sm:w-12"
                />

                <span className="text-[10px] tracking-[0.24em] text-slate-500 sm:text-xs sm:tracking-[0.28em]">
                  SELECTED WORK
                </span>
              </div>

              {/* Heading */}

              <h2
                id="projects-heading"
                className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
              >
                Software built around{" "}
                <span className="text-slate-500">real problems.</span>
              </h2>
            </div>

            {/* Supporting description */}

            <p className="max-w-md text-sm leading-6 text-slate-500 sm:leading-7 lg:self-end">
              Projects focused on backend engineering, developer tooling,
              full-stack systems and practical software architecture.
            </p>
          </div>

          {/* =====================================================
              CodeSyncVault — Flagship Project
              ===================================================== */}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ProjectCaseStudy
              number="01"
              variant="compact"
              eyebrow="FLAGSHIP PROJECT"
              title="CodeSyncVault"
              image={codesyncvaultImage}
              imageAlt="CodeSyncVault coding solution sync dashboard"
              description="Automatically captures accepted coding submissions, collects problem metadata and source code, and syncs organized solutions to GitHub."
              technologies={[
                "WXT",
                "React",
                "TypeScript",
                "Spring Boot",
                "Java",
                "GitHub API",
                "OAuth 2.0",
              ]}
              workflow={[
                {
                  label: "Coding Sites",
                  icon: Globe,
                },
                {
                  label: "Extension",
                  icon: Code2,
                },
                {
                  label: "Extract",
                  icon: Code2,
                },
                {
                  label: "Spring Boot API",
                  icon: Server,
                },
                {
                  label: "GitHub",
                  icon: GitBranch,
                },
              ]}
              github="https://github.com/vivekkushwahaofficial/CodeSyncVault"
              live="https://code-vault-website.vercel.app/"
              install="https://chromewebstore.google.com/detail/codeSyncvault/loigjljekeahnjccojnnkmagibghofbn"
            />

            <ProjectCaseStudy
              number="02"
              variant="compact"
              eyebrow="REAL-TIME SYSTEM"
              title="FrameHost"
              image={framehostImage}
              imageAlt="FrameHost synchronized YouTube playback application"
              description="Creates shared watch rooms and synchronizes YouTube playback across devices, with authenticated device sessions and Host-managed permissions."
              technologies={[
                "React",
                "TypeScript",
                "Java 21",
                "Spring Boot",
                "WebSocket / STOMP",
                "YouTube IFrame API",
              ]}
              workflow={[
                {
                  label: "React UI",
                  icon: Code2,
                },
                {
                  label: "Room REST APIs",
                  icon: Globe,
                },
                {
                  label: "Spring Boot",
                  icon: Server,
                },
                {
                  label: "WebSocket / STOMP",
                  icon: GitBranch,
                },
                {
                  label: "YouTube Player",
                  icon: Code2,
                },
              ]}
              github="https://github.com/vivekkushwahaofficial/FrameHost"
              live="https://frame-host.vercel.app/"
            />

            {/* =====================================================
              Secondary Projects
              ===================================================== */}

            <ProjectCaseStudy
              number="03"
              variant="compact"
              eyebrow="INTERNSHIP PROJECT"
              title="Legal Match Pro"
              image={legalmatchproImage}
              imageAlt="Legal Aid Matching Platform interface"
              description="Contributed backend features to a legal assistance platform during the Infosys Springboard internship."
              technologies={[
                "Java",
                "Spring Boot",
                "Spring Security",
                "Spring Data JPA",
                "PostgreSQL",
                "JWT",
                "REST APIs",
              ]}
              workflow={[
                {
                  label: "React",
                  icon: Code2,
                },
                {
                  label: "Spring Boot API",
                  icon: Server,
                },
                {
                  label: "JWT Security",
                  icon: LockKeyhole,
                },
                {
                  label: "PostgreSQL",
                  icon: Server,
                },
              ]}
               github="https://github.com/vivekkushwahaofficial/LegalMatch-Pro"
              live="https://legal-match-pro.vercel.app/"
            />

            <ProjectCaseStudy
              number="04"
              variant="compact"
              eyebrow="FULL-STACK PROJECT"
              title="PeerNexus"
              image={peernexusImage}
              imageAlt="PeerNexus collaborative learning interface"
              description="A peer-learning platform with secure APIs, real-time messaging and collaborative student features."
              technologies={[
                "Java",
                "Spring Boot",
                "React",
                "PostgreSQL",
                "WebSockets",
                "JWT",
                "Docker",
                "Cloudinary",
              ]}
              workflow={[
                {
                  label: "React",
                  icon: Code2,
                },
                {
                  label: "Spring Boot API",
                  icon: Server,
                },
                {
                  label: "WebSockets",
                  icon: GitBranch,
                },
                {
                  label: "PostgreSQL",
                  icon: Server,
                },
              ]}
              github="https://github.com/vivekkushwahaofficial/peernexus"
              live="https://peernexus.vercel.app/"
            />
          </div>

          {/* =====================================================
              End note
              ===================================================== */}

          <div className="mt-6 flex items-start gap-3 border-t border-white/[0.06] pt-4 text-[10px] leading-5 text-slate-600 sm:mt-7 sm:items-center sm:text-xs">
            <LockKeyhole
              size={13}
              className="mt-0.5 shrink-0 sm:mt-0 sm:h-3.5 sm:w-3.5"
            />

            <span>
              Projects demonstrate backend APIs, real-time communication and
              maintainable system architecture.
            </span>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

export default Projects;
