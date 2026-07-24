import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Calendar, Mail, Send, Smartphone } from "lucide-react";
import Section from "./ui/Section";
import Card from "./ui/Card";
import Button from "./ui/Button";
import AuroraField from "./ui/AuroraField";
import { revealItem, scaleIn, staggerContainer, viewportOnce } from "../lib/motion";
import { COMPANY } from "../constants";

type ContactStatus = "idle" | "submitting" | "success" | "error";

const INPUT_CLASSES =
  "w-full rounded-lg border border-hairline/50 bg-surface-0/60 p-3 text-ink placeholder:text-ink-subtle transition-colors focus-ring";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<ContactStatus>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    if (COMPANY.contactWebhookUrl) {
      try {
        const res = await fetch(COMPANY.contactWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) throw new Error("request failed");
        setStatus("success");
      } catch {
        setStatus("error");
      }
    } else {
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject || "Consulta desde la web")}&body=${body}`;
      setStatus("success");
    }
  };

  return (
    // No `title` passed to Section here on purpose — Contact renders its own
    // bespoke two-line gradient h2 (id="contact-title") inside the left
    // column instead of Section's shared eyebrow/title/description slot.
    // See Section.tsx's `title?` JSDoc for the contract this relies on.
    <Section id="contact" backdrop={<AuroraField intensity="dim" />}>
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.h2 id="contact-title" variants={revealItem} className="text-h2 mb-6">
            Hablemos de <br />
            <span className="text-gradient">tu negocio.</span>
          </motion.h2>
          <motion.p variants={revealItem} className="mb-8 max-w-lg text-body text-ink-muted">
            Contanos qué proceso te quita más tiempo hoy. Te mostramos cómo automatizarlo con
            IA.
          </motion.p>

          <motion.div variants={revealItem} className="mb-8 grid gap-4 sm:grid-cols-2">
            <Card variant="flat" className="group relative flex items-center gap-4 p-4">
              <span className="rounded-lg bg-surface-3 p-3 transition-transform group-hover:scale-110">
                <Mail className="h-5 w-5 text-primary" />
              </span>
              <div>
                <span className="block text-xs text-ink-subtle">Escribinos</span>
                <span className="font-semibold text-ink">{COMPANY.email}</span>
              </div>
              <a
                href={`mailto:${COMPANY.email}`}
                aria-label={`Escribinos por email a ${COMPANY.email}`}
                className="absolute inset-0 rounded-card focus-ring"
              />
            </Card>

            <Card variant="flat" className="group relative flex items-center gap-4 p-4">
              <span className="rounded-lg bg-surface-3 p-3 transition-transform group-hover:scale-110">
                <Smartphone className="h-5 w-5 text-secondary" />
              </span>
              <div>
                <span className="block text-xs text-ink-subtle">WhatsApp</span>
                <span className="font-semibold text-ink">{COMPANY.whatsappDisplay}</span>
              </div>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Escribinos por WhatsApp al ${COMPANY.whatsappDisplay}`}
                className="absolute inset-0 rounded-card focus-ring"
              />
            </Card>
          </motion.div>

          <motion.div variants={revealItem}>
            <Button as="a" href={COMPANY.calendlyUrl || "#contact"} size="lg">
              <Calendar className="h-4 w-4" /> Agendar una llamada
            </Button>
          </motion.div>
        </motion.div>

        <Card
          variant="raised"
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="gradient-hairline p-8 backdrop-blur-xl"
        >
          <h3 className="text-h3 mb-6 text-ink">Envianos un mensaje</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-medium text-ink-muted">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={INPUT_CLASSES}
                  placeholder="Juan Pérez"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-medium text-ink-muted">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={INPUT_CLASSES}
                  placeholder="juan@ejemplo.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-subject" className="text-sm font-medium text-ink-muted">
                Asunto
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className={INPUT_CLASSES}
                placeholder="Consulta sobre tu proyecto"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-ink-muted">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className={`${INPUT_CLASSES} h-32 resize-none`}
                placeholder="Contanos sobre tu proyecto..."
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === "submitting"}
              className="w-full"
            >
              <Send className="h-4 w-4" /> Enviar Mensaje
            </Button>
            {status === "success" && (
              <p role="status" aria-live="polite" className="text-center text-sm text-primary">
                ¡Gracias! Te vamos a responder a la brevedad.
              </p>
            )}
            {status === "error" && (
              <p role="status" aria-live="polite" className="text-center text-sm text-danger">
                Ocurrió un error al enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.
              </p>
            )}
          </form>
        </Card>
      </div>
    </Section>
  );
};

export default Contact;
