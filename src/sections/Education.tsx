import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import { certifications, education } from "../data";
import { fadeUp, staggerContainer } from "../components/Reveal";
import { Section } from "../components/Section";

const pad = (n: number) => String(n).padStart(2, "0");

export function Education() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.floor(progress * education.length);
    setActive(Math.min(education.length - 1, Math.max(0, index)));
  });

  const current = education[active];

  return (
    <Section id="education" eyebrow="Education & certifications" title="Where I studied and what I have earned.">
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-12">
        <div className="hidden md:block">
          <div className="sticky top-28 h-[60vh] overflow-hidden rounded-2xl border border-border bg-surface">
            <AnimatePresence initial={false}>
              <motion.img
                key={current.image}
                src={current.image}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, var(--background) 0%, transparent 60%)" }}
            />
            <div aria-live="polite" className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-display text-sm tracking-widest text-primary">
                {pad(active + 1)} / {pad(education.length)}
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.school}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="mt-2 font-display text-2xl text-fg"
                >
                  {current.school}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div ref={listRef} className="relative">
          <div aria-hidden="true" className="absolute top-0 bottom-0 left-4 w-px bg-border">
            <motion.div style={{ scaleY: lineScale }} className="h-full w-full origin-top bg-primary shadow-[0_0_12px_rgb(var(--primary-rgb)/0.8)]" />
          </div>
          <ol className="space-y-10 md:space-y-16">
            {education.map((item, index) => {
              const isActive = index === active;
              return (
                <motion.li
                  key={item.school}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-4 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-primary shadow-[0_0_14px_rgb(var(--primary-rgb)/0.9)] transition-colors duration-500 ${
                      index <= active ? "bg-primary" : "bg-bg"
                    }`}
                  />
                  <article
                    className={`glow-hover flex flex-col rounded-2xl border bg-surface p-6 transition-colors duration-500 sm:p-8 ${
                      isActive ? "border-primary/60" : "border-border"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                          <GraduationCap size={20} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg leading-snug">{item.school}</h3>
                          <p className="text-sm text-muted">{item.degree}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">{item.period}</span>
                    </div>
                    <p className="mt-5 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-fg">
                      {item.score}
                    </p>
                    {item.courses.length > 0 && (
                      <div className="mt-6 border-t border-border pt-5">
                        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted">
                          <BookOpen size={14} aria-hidden="true" className="text-primary" />
                          Relevant courses
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {item.courses.map((course) => (
                            <li key={course} className="rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium">
                              {course}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-12"
      >
        <motion.h3 variants={fadeUp} className="mb-5 inline-flex items-center gap-2 font-display text-xl">
          <Award size={20} className="text-primary" aria-hidden="true" />
          Courses and certificates
        </motion.h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <motion.li
              key={cert.title}
              variants={fadeUp}
              className="glow-hover flex gap-4 rounded-2xl border border-border bg-surface p-5"
            >
              <span aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 rounded-full bg-primary shadow-[0_0_12px_rgb(var(--primary-rgb)/0.9)]" />
              <div>
                <p className="font-semibold leading-snug">{cert.title}</p>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
