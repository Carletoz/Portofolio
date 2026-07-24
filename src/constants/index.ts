import {
  Github, Linkedin, Mail, Twitter,
  Bot, Workflow, FileSearch, Receipt, TrendingUp,
} from "lucide-react";

export const COMPANY = {
  name: "Cardizia",
  tagline: "Sistemas de IA para hacer crecer tu PyME",
  email: "hola@cardizia.com", // TODO: reemplazar con el email real
  whatsapp: "5491100000000", // TODO: reemplazar con el número real (solo dígitos, con código de país, sin +)
  whatsappDisplay: "+54 9 11 0000-0000", // TODO: formato visible, actualizar junto con whatsapp
  calendlyUrl: "", // TODO: URL de Calendly/Cal.com — si está vacío, los CTAs de "agendar" apuntan a #contact
  contactWebhookUrl: "", // TODO: URL de un webhook de n8n para recibir el formulario de contacto — si está vacío, se usa fallback a mailto
};

export const SOCIAL_LINKS = [
  { name: "GitHub", icon: Github, url: "https://github.com/Carletoz?tab=repositories" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/" }, // TODO: URL real
  { name: "Twitter", icon: Twitter, url: "https://twitter.com/" }, // TODO: URL real
  { name: "Email", icon: Mail, url: `mailto:${COMPANY.email}` },
];

export interface ServiceItem {
  icon: typeof Bot;
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  { icon: Bot, title: "Chatbots con IA", description: "Agentes conversacionales para WhatsApp, Instagram y web que atienden a tus clientes 24/7 sin perder el tono humano de tu marca.", tags: ["OpenAI", "WhatsApp API", "n8n"] },
  { icon: Workflow, title: "Automatizaciones con n8n", description: "Conectamos tus herramientas (CRM, planillas, mail, facturación) para eliminar tareas manuales repetitivas.", tags: ["n8n", "APIs", "Integraciones"] },
  { icon: FileSearch, title: "Asistentes internos con RAG", description: "Un buscador con IA sobre tus manuales, políticas y catálogos para que tu equipo encuentre respuestas al instante.", tags: ["RAG", "Vector DB", "LLMs"] },
  { icon: Receipt, title: "Automatización de documentos", description: "Extraemos datos de facturas y remitos con OCR + IA y los cargamos solos en tu sistema contable.", tags: ["OCR", "IA", "Contabilidad"] },
  { icon: TrendingUp, title: "Lead scoring y CRM", description: "Priorizamos y hacemos seguimiento automático de tus leads para que tu equipo de ventas cierre más rápido.", tags: ["CRM", "IA", "Ventas"] },
];

export interface CaseStudyLink {
  demo?: string;
  github?: string;
}

export interface CaseStudy {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  links: CaseStudyLink;
}

// TODO: estos son casos ilustrativos — reemplazar con casos reales de clientes
export const CASE_STUDIES: CaseStudy[] = [
  { id: 1, title: "Chatbot de atención 24/7 para e-commerce", description: "Bot en WhatsApp que responde dudas de stock, envíos y devoluciones, liberando al equipo de soporte para casos complejos.", tech: ["WhatsApp API", "OpenAI", "n8n"], image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000", links: { demo: "#", github: "#" } },
  { id: 2, title: "Automatización de facturación", description: "Extracción automática de datos de facturas con OCR + IA, cargados directo al sistema contable sin digitación manual.", tech: ["OCR", "n8n", "IA"], image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000", links: { demo: "#", github: "#" } },
  { id: 3, title: "Asistente interno de conocimiento", description: "Buscador con IA sobre manuales y políticas internas para que el equipo encuentre respuestas en segundos.", tech: ["RAG", "LLMs", "Vector DB"], image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000", links: { demo: "#", github: "#" } },
];

export interface ProcessStep {
  id: number;
  title: string;
  period: string;
  description: string;
}

export const PROCESS: ProcessStep[] = [
  { id: 1, title: "Diagnóstico", period: "Semana 1", description: "Relevamos tus procesos actuales y detectamos qué automatizar primero para un impacto rápido." },
  { id: 2, title: "Diseño de la solución", period: "Semana 2", description: "Diseñamos el chatbot o flujo de automatización a medida de tu operación real." },
  { id: 3, title: "Implementación", period: "Semanas 3-4", description: "Desarrollamos e integramos el sistema con las herramientas que ya usás." },
  { id: 4, title: "Soporte continuo", period: "Ongoing", description: "Monitoreamos el uso real y ajustamos el sistema para que siga dando resultados." },
];
