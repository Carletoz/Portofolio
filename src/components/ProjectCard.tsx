import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface ProjectLink {
    demo?: string;
    github?: string;
}

interface ProjectProps {
    title: string;
    description: string;
    tech: string[];
    image: string;
    links: ProjectLink;
    index: number;
}

const ProjectCard = ({ title, description, tech, image, links, index }: ProjectProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300"
        >
            <div className="relative overflow-hidden h-48 md:h-60">
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                    {links.demo && (
                        <a href={links.demo} className="p-2 bg-slate-950/80 rounded-full hover:text-primary transition-colors backdrop-blur-sm">
                            <ExternalLink className="w-5 h-5" />
                        </a>
                    )}
                    {links.github && (
                        <a href={links.github} className="p-2 bg-slate-950/80 rounded-full hover:text-primary transition-colors backdrop-blur-sm">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-slate-400 mb-4 line-clamp-3 text-sm">{description}</p>
                <div className="flex flex-wrap gap-2">
                    {tech.map((t) => (
                        <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/5">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
