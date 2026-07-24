import { useRef } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import CaseStudyCard from "./CaseStudyCard";
import { staggerContainer, viewportOnce } from "../lib/motion";
import { useParallax } from "../lib/useParallax";
import { CASE_STUDIES } from "../constants";

const CaseStudies = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerY = useParallax(headerRef, 24);

  return (
    <Section
      id="case-studies"
      eyebrow="Casos"
      title={
        <>
          Casos de <span className="text-gradient">Éxito</span>
        </>
      }
      description="Ejemplos ilustrativos de lo que podemos construir para tu negocio."
      headerRef={headerRef}
      headerStyle={{ y: headerY }}
    >
      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {CASE_STUDIES.map((caseStudy) => (
          <li key={caseStudy.id} className="h-full">
            <CaseStudyCard
              title={caseStudy.title}
              description={caseStudy.description}
              tech={caseStudy.tech}
              image={caseStudy.image}
              links={caseStudy.links}
            />
          </li>
        ))}
      </motion.ul>
    </Section>
  );
};

export default CaseStudies;
