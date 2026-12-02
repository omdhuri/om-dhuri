import SectionHeader from "./SectionHeader";
import { ArrowUpRight } from "./Icons";
import { PROJECTS } from "../siteData";

function ProjectVisual({ variant, num }: { variant: string; num: string }) {
  const dark = variant === "bg-ink";
  return (
    <div
      className={`relative h-52 overflow-hidden rounded-[24px] sm:h-60 ${
        dark ? "bg-ink" : "bg-white shadow-[inset_0_2px_10px_rgba(0,0,0,0.03)]"
      }`}
    >
      {dark ? (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:34px_34px]" />
          <div className="absolute -right-14 -top-18 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,117,0,0.28)_0%,rgba(255,117,0,0)_70%)]" />
          <div className="absolute bottom-6 left-6 h-16 w-16 rounded-full border border-white/20" />
        </>
      ) : (
        <>
          <div className="dot-grid absolute inset-0" />
          <div className="absolute bottom-6 left-6 flex items-end gap-2">
            {[34, 56, 42, 70, 52].map((h, i) => (
              <span
                key={i}
                className={`w-3 rounded-full ${i === 3 ? "bg-accent" : "bg-ink/15"}`}
                style={{ height: h }}
              />
            ))}
          </div>
        </>
      )}
      <span
        className={`absolute right-6 top-4 text-[88px] font-black leading-none tracking-tighter ${
          dark ? "text-white/10" : "text-ink/5"
        }`}
      >
        {num}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1512px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionHeader num="02" label="Selected Work" />
            <div className="reveal" data-delay="80">
              <h2 className="mt-8 text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-none tracking-[-0.03em] text-ink">
                Projects by Om Dhuri
              </h2>
            </div>
          </div>
          <div className="reveal" data-delay="140">
            <p className="max-w-[390px] text-[14px] leading-relaxed text-neutral-600">
              Om Dhuri ships full-stack and generative AI software with Python, FastAPI, Flask, React, and the Google
              Gemini API — spanning CharismaAI, SkillSync, and client production launches.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const primaryUrl = p.liveUrl ?? p.repoUrl ?? "#";
            const secondaryRepo = p.liveUrl && p.repoUrl ? p.repoUrl : null;
            return (
              <div key={p.num} className="reveal" data-delay={i * 100}>
                <article
                  id={p.slug}
                  className="group relative flex h-full flex-col rounded-[32px] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-transform duration-500 hover:-translate-y-2"
                >
                  <ProjectVisual variant={p.visual} num={p.num} />
                  <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[22px] font-bold tracking-tight text-ink">
                          <a
                            href={primaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors after:absolute after:inset-0 after:rounded-[32px] hover:text-[#B84A00]"
                          >
                            {p.title}
                          </a>
                        </h3>
                        <p className="mt-2 max-w-[380px] text-[13.5px] leading-relaxed text-neutral-600">{p.desc}</p>
                        <p className="mt-2 text-[12px] font-medium text-ink/85">{p.proof}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2f2f2] shadow-[0_4px_14px_rgba(0,0,0,0.05)] transition-all duration-300 group-hover:bg-accent"
                      >
                        <ArrowUpRight className="h-4.5 w-4.5 text-ink transition-all duration-300 group-hover:rotate-45 group-hover:text-white" />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-[#f2f2f2] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-600 shadow-[inset_0_2px_10px_rgba(0,0,0,0.03)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {secondaryRepo && (
                        <a
                          href={secondaryRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${p.title} GitHub repository`}
                          className="relative z-10 text-[11px] font-semibold tracking-[0.14em] text-neutral-600 uppercase underline decoration-black/20 underline-offset-4 transition-colors hover:text-ink"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
