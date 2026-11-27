import { profile } from "@/content/profile";
import { GlassSheen } from "./GlassSheen";
import { Parallax, Stagger, StaggerItem } from "./motion";
import { PinnedAboutReveal } from "./PinnedReveal";
import { SectionHeading } from "./SectionHeading";

const principles = [
  {
    title: "Triage first",
    body: "Work out what is critical before touching anything, then escalate early with the facts already gathered.",
  },
  {
    title: "Write it down",
    body: "Every incident gets its findings and fix documented, so the next similar case is resolved faster.",
  },
  {
    title: "Understand the system",
    body: "Having built APIs and CRMs, I know what sits behind the ticket, which makes the root cause easier to find.",
  },
];

export function About() {
  /* Built once, handed to PinnedAboutReveal, which renders it beside either
     the pinned paragraph crossfade (roomy desktop) or the plain stacked
     layout (everywhere else) — same markup either way. */
  const aside = (
    <Parallax>
      <Stagger className="space-y-4">
        {principles.map((principle) => (
          <StaggerItem key={principle.title}>
            <GlassSheen className="rounded-2xl" size={260}>
              <div className="rounded-2xl border border-line-soft bg-subtle/80 p-6 backdrop-blur-xl transition-colors duration-500 hover:border-line">
                <h3 className="font-semibold tracking-[-0.01em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {principle.body}
                </p>
              </div>
            </GlassSheen>
          </StaggerItem>
        ))}
      </Stagger>
    </Parallax>
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="container-wide px-6 py-24 sm:px-8 sm:py-32"
    >
      <SectionHeading eyebrow="03 — About" title="How I work." id="about-heading" />

      <div className="mt-16">
        <PinnedAboutReveal paragraphs={profile.about} aside={aside} />
      </div>
    </section>
  );
}
