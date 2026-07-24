import { useRef } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import { slideInX, staggerContainer, viewportOnce } from "../lib/motion";
import { useScrollProgress } from "../lib/useParallax";
import { PROCESS } from "../constants";

const Process = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(timelineRef);

  return (
    <Section
      id="process"
      width="prose"
      tone="band"
      eyebrow="Proceso"
      title={
        <>
          Cómo <span className="text-primary">Trabajamos</span>
        </>
      }
    >
      <div ref={timelineRef} className="relative ml-6 md:ml-0">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px bg-hairline/40"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress, originY: 0 }}
          className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-primary to-secondary-deep"
        />

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-12"
        >
          {PROCESS.map((step) => (
            <motion.li
              key={step.id}
              variants={slideInX}
              className="relative pl-8 md:pl-12"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-surface-1"
              />

              <p className="text-eyebrow uppercase text-secondary">Paso {step.id}</p>
              <div className="mt-1 mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-h3 text-ink">{step.title}</h3>
                <span className="w-fit rounded-full bg-surface-2 px-3 py-1 text-sm font-medium text-ink-subtle">
                  {step.period}
                </span>
              </div>
              <p className="max-w-2xl text-body text-ink-muted">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </Section>
  );
};

export default Process;
