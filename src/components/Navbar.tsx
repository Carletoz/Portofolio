import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Menu, X } from "lucide-react";
import Button from "./ui/Button";
import { collapse } from "../lib/motion";
import { cn } from "../lib/cn";
import { COMPANY } from "../constants";

const NAV_LINKS = [
  { name: "Servicios", href: "#services" },
  { name: "Casos de Éxito", href: "#case-studies" },
  { name: "Proceso", href: "#process" },
  { name: "Contacto", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled((prev) => {
        const next = window.scrollY > 50;
        return prev === next ? prev : next;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Non-modal disclosure pattern (WAI-ARIA APG): the drawer does not trap
  // focus (it doesn't block the rest of the page), but it MUST return focus
  // to the toggle button on close so Escape/link-clicks don't drop focus
  // into <body> when the closing element unmounts mid AnimatePresence exit.
  const closeMenu = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Principal"
        className={cn(
          "mx-auto flex items-center justify-between transition-all duration-300 ease-expo",
          scrolled
            ? "mt-4 max-w-6xl rounded-full border border-hairline/40 bg-surface-2/70 px-6 py-3 shadow-elevated backdrop-blur-md"
            : "max-w-7xl px-6 py-6",
        )}
      >
        <a href="#" className="group flex items-center gap-2 rounded-full focus-ring">
          <span className="rounded-lg bg-gradient-to-tr from-primary to-secondary-mid p-2 transition-shadow group-hover:shadow-glow-primary">
            <Bot className="h-6 w-6 text-surface-0" />
          </span>
          <span className="text-gradient text-xl font-bold">{COMPANY.name}</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHovered(link.name)}
              onMouseLeave={() => setHovered(null)}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors focus-ring hover:text-ink"
            >
              {hovered === link.name ? (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 -z-10 rounded-full bg-surface-3"
                />
              ) : null}
              {link.name}
            </a>
          ))}
          <Button as="a" href="#contact" variant="ghost" size="md" className="ml-2">
            Hablemos
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          ref={toggleRef}
          type="button"
          className="rounded-full p-2 text-ink focus-ring md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={collapse}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden border-b border-hairline/40 bg-surface-1 md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-ink-muted focus-ring hover:text-ink"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
