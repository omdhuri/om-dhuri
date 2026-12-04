import SectionHeader from "./SectionHeader";
import { SKILLS_MATRIX } from "../siteData";

const STATS = [
  { value: "8.25", label: "DMCE B.E. CGPA" },
  { value: "Runner-Up", label: "QuantumHack 2.0" },
  { value: "Top 75", label: "GenAI Mumbai (418+)" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1512px] px-5 sm:px-8 lg:px-12">
        <SectionHeader num="01" label="About" />
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="reveal" data-delay="80">
            <h2 className="text-[clamp(1.9rem,3.4vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-ink">
              Om Dhuri builds full-stack web apps and{" "}
              <span className="text-[#B84A00]">practical AI</span> meant to ship and hold up in the real world.
            </h2>
          </div>
          <div>
            <div className="reveal" data-delay="160">
              <p className="text-[15.5px] leading-relaxed text-neutral-600">
                I&apos;m Om Dhuri (Om Rajan Dhuri), a 3rd-year Computer Engineering student at Datta Meghe College of
                Engineering (DMCE), Airoli, Navi Mumbai (University of Mumbai, Class of 2028, 8.25 CGPA), based in
                Kalyan, Maharashtra.
              </p>
              <p className="mt-5 text-[15.5px] leading-relaxed text-neutral-600">
                Working across React, Node.js, Express.js, FastAPI, Flask, and MongoDB/MySQL, I focus on turning ideas
                into live products — from placing 1st Runner-Up at QuantumHack Supernova 2.0 with FinShield and Top 75
                at GenAI Hackathon Mumbai with CharismaAI to shipping SEO-ranked freelance client sites. Currently
                seeking Backend and Full-Stack internships.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {STATS.map((s, i) => (
                <div key={s.label} className="reveal" data-delay={220 + i * 90}>
                  <div className="rounded-[22px] bg-white px-2.5 py-6 text-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.03)] transition-transform duration-300 hover:-translate-y-1 sm:px-4">
                    <div className="text-xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.value}</div>
                    <div className="mt-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-neutral-600">
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Structured Technical Stack & Credentials Table */}
        <div
          id="credentials"
          className="reveal mt-16 overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] sm:p-8"
          data-delay="120"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
            <h3 className="text-[18px] font-bold tracking-tight text-ink">
              Technical Stack, Certifications &amp; Hackathon Record
            </h3>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-neutral-600 uppercase">
              Verified Credentials
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <caption className="sr-only">
                Om Dhuri verified technical stack, Oracle certifications, and hackathon achievements
              </caption>
              <thead>
                <tr className="border-y border-black/[0.07] text-[10.5px] font-semibold tracking-[0.18em] text-neutral-600 uppercase">
                  <th scope="col" className="py-3.5 pr-6">
                    Category
                  </th>
                  <th scope="col" className="py-3.5 pr-6">
                    Technologies &amp; Credentials
                  </th>
                  <th scope="col" className="py-3.5">
                    Applied In / Issuer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {SKILLS_MATRIX.map((row) => (
                  <tr key={row.category}>
                    <th scope="row" className="py-4 pr-6 align-top font-semibold whitespace-nowrap text-ink">
                      {row.category}
                    </th>
                    <td className="py-4 pr-6 align-top leading-relaxed text-neutral-600">{row.items}</td>
                    <td className="py-4 align-top leading-relaxed text-neutral-600">{row.appliedIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
