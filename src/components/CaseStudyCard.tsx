import { ExternalLink, Github } from "lucide-react";
import Card from "./ui/Card";
import Tag from "./ui/Tag";
import { revealItem } from "../lib/motion";
import type { CaseStudy } from "../constants";

type CaseStudyCardProps = Omit<CaseStudy, "id">;

const CaseStudyCard = ({ title, description, tech, image, links }: CaseStudyCardProps) => {
  return (
    <Card
      as="article"
      variant="spotlight"
      bare
      variants={revealItem}
      className="group h-full overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden md:h-60">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          width={400}
          height={240}
          className="h-full w-full object-cover transition-transform duration-500 ease-expo group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-surface-2/50 to-transparent" />
        <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          {links.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${title}`}
              className="rounded-full bg-surface-2/80 p-2 text-ink transition-colors focus-ring hover:text-primary"
            >
              <ExternalLink className="h-5 w-5" />
            </a>
          )}
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver repositorio de ${title}`}
              className="rounded-full bg-surface-2/80 p-2 text-ink transition-colors focus-ring hover:text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-h3 mb-2 text-ink transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mb-4 line-clamp-3 text-sm text-ink-muted">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default CaseStudyCard;
