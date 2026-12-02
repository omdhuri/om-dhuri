import SectionHeader from "./SectionHeader";
import { FAQS } from "../siteData";

export default function Faq() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1512px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionHeader num="03" label="Entity FAQ" />
            <div className="reveal" data-delay="80">
              <h2 className="mt-8 text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">
                Frequently Asked Questions
              </h2>
            </div>
          </div>
          <div className="reveal" data-delay="140">
            <p className="max-w-[360px] text-[14px] leading-relaxed text-neutral-600">
              Direct answers about Om Dhuri&apos;s engineering background, Oracle Cloud certifications, flagship AI
              projects, and internship availability.
            </p>
          </div>
        </div>

        <dl className="mt-14 grid gap-6 md:grid-cols-2">
          {FAQS.map((item, i) => (
            <div
              key={item.question}
              className="reveal rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] sm:p-8"
              data-delay={i * 70}
            >
              <dt className="text-[18px] font-bold leading-snug tracking-tight text-ink">{item.question}</dt>
              <dd className="mt-3 text-[14.5px] leading-relaxed text-neutral-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
