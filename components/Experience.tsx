import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Briefcase, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="A track record of delivering enterprise Java solutions across banking, consulting, and technology firms."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-1/2" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.08}>
                <div className="relative flex gap-6 sm:gap-0">
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                    <Briefcase className="h-4 w-4" />
                  </div>

                  <div
                    className={`glass-card w-full rounded-2xl p-6 sm:w-[calc(50%-2.5rem)] ${
                      i % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"
                    }`}
                  >
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold">{exp.role}</h3>
                      <span className="font-mono text-xs text-primary">{exp.period}</span>
                    </div>
                    <div className="mb-3 flex items-center gap-2 text-sm text-muted">
                      <span className="font-medium text-foreground">{exp.company}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {exp.location}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {exp.points.map((point, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
