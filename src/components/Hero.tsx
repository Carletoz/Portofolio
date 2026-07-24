import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bot, TrendingUp, Workflow } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import AuroraField from "./ui/AuroraField";
import { revealItem, staggerContainer, staggerTight } from "../lib/motion";
import { useParallax } from "../lib/useParallax";
import { COMPANY, SOCIAL_LINKS } from "../constants";

const FEATURES = [
  { icon: Bot, label: "Chatbots que atienden 24/7" },
  { icon: Workflow, label: "Automatizaciones a medida" },
  { icon: TrendingUp, label: "Foco 100% en PyMEs" },
];

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const panelY = useParallax(heroRef, 40);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <AuroraField intensity="full" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div
            variants={revealItem}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline/40 bg-surface-2/60 px-3 py-1 text-sm text-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Cupo abierto para nuevos proyectos
          </motion.div>

          <motion.h1 id="hero-title" variants={revealItem} className="text-display mb-6">
            Automatizá tu negocio
            <br />
            <span className="text-gradient">con Inteligencia Artificial</span>
          </motion.h1>

          <motion.p variants={revealItem} className="mb-8 max-w-xl text-body text-ink-muted">
            En Cardizia diseñamos chatbots, automatizaciones y agentes de IA a medida
            para que tu PyME ahorre tiempo, atienda mejor a sus clientes y venda más —
            sin sumar gente ni procesos complicados.
          </motion.p>

          <motion.div variants={revealItem} className="flex flex-wrap gap-4">
            <Button as="a" href="#services" size="lg">
              Ver Servicios <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              as="a"
              href={COMPANY.calendlyUrl || "#contact"}
              variant="ghost"
              size="lg"
            >
              Agendar una llamada
            </Button>
          </motion.div>

          <motion.div variants={revealItem} className="mt-12 flex items-center gap-6">
            {SOCIAL_LINKS.map((link) => {
              const isMailto = link.url.startsWith("mailto:");
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  aria-label={link.name}
                  className="rounded-full text-ink-muted transition-colors focus-ring hover:text-ink"
                >
                  <link.icon className="h-6 w-6" />
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        <Card
          variant="raised"
          style={{ y: panelY }}
          className="gradient-hairline hidden min-h-[420px] p-10 md:block"
        >
          <motion.ul
            variants={staggerTight}
            initial="hidden"
            animate="visible"
            className="flex h-full flex-col justify-center gap-6"
          >
            {FEATURES.map((feature) => (
              <motion.li
                key={feature.label}
                variants={revealItem}
                className="flex items-center gap-4"
              >
                <span className="rounded-xl border border-hairline/40 bg-surface-2 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </span>
                <span className="text-lg font-medium text-ink">{feature.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </Card>
      </div>
    </section>
  );
};

export default Hero;
