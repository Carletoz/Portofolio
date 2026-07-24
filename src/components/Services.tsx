import { useRef } from "react";
import { motion } from "framer-motion";
import Section from "./ui/Section";
import Card from "./ui/Card";
import Tag from "./ui/Tag";
import { revealItem, staggerContainer, viewportOnce } from "../lib/motion";
import { useParallax } from "../lib/useParallax";
import { SERVICES } from "../constants";

const Services = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerY = useParallax(headerRef, 24);

  return (
    <Section
      id="services"
      tone="band"
      align="center"
      eyebrow="Servicios"
      title={
        <>
          Soluciones de IA para tu <span className="text-primary">día a día</span>
        </>
      }
      description="Elegí el sistema que tu negocio necesita hoy y escalá cuando quieras."
      headerRef={headerRef}
      headerStyle={{ y: headerY }}
    >
      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SERVICES.map((service) => (
          <li key={service.title} className="h-full">
            <Card
              variant="spotlight"
              variants={revealItem}
              className="group flex h-full flex-col items-start gap-3"
            >
              <span className="rounded-lg bg-primary/10 p-2.5 text-primary ring-1 ring-primary/20">
                <service.icon className="h-8 w-8" />
              </span>
              <h3 className="text-h3 text-ink transition-colors group-hover:text-primary">
                {service.title}
              </h3>
              <p className="text-sm text-ink-muted">{service.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </Card>
          </li>
        ))}
      </motion.ul>
    </Section>
  );
};

export default Services;
