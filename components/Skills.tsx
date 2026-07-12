import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills & Technologies"
          description="The languages, frameworks, and platforms I use to design and ship enterprise-grade systems."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.1}>
              <div className="glass-card h-full rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <h3 className="mb-4 font-semibold text-primary">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
