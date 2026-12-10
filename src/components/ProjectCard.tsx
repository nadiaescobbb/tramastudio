
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  theme?: "dark" | "light";
}

const revealEase = [0.2, 0, 0, 1] as const;

const statusLabels: Record<Project["status"], string> = {
  maqueta: "Maqueta",
  "en-desarrollo": "En desarrollo",
  publicado: "Publicado",
};

export const ProjectCard = ({
  project,
  index,
  theme = "dark",
}: ProjectCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const image = project.image;
  const hasImage = Boolean(image) && !imageError;

  const tags = [
    project.category,
    ...project.format.split(/\s*\+\s*/),
  ].join(" · ");

  const isLight = theme === "light";

  return (
    <motion.div
      layout
      initial={{
        y: shouldReduceMotion ? 0 : 80,
        opacity: 0,
        clipPath: shouldReduceMotion
          ? "inset(0% 0 0 0)"
          : "inset(20% 0 0 0)",
      }}
      whileInView={{
        y: 0,
        opacity: 1,
        clipPath: "inset(0% 0 0 0)",
      }}
      exit={{
        y: shouldReduceMotion ? 0 : 24,
        opacity: 0,
        clipPath: shouldReduceMotion
          ? "inset(0% 0 0 0)"
          : "inset(10% 0 0 0)",
      }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.9,
        ease: revealEase,
        delay: shouldReduceMotion ? 0 : index * 0.07,
        layout: {
          duration: shouldReduceMotion ? 0 : 0.35,
          ease: revealEase,
        },
      }}
    >
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver proyecto ${project.name} en una nueva pestaña`}
        className={`group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
          isLight
            ? "text-foreground focus-visible:ring-foreground focus-visible:ring-offset-background"
            : "text-background focus-visible:ring-background focus-visible:ring-offset-foreground"
        }`}
      >
        <motion.div className="relative">
          <motion.div
            className={`relative aspect-[16/11] overflow-hidden rounded-2xl ${
              isLight ? "bg-background" : "bg-foreground"
            }`}
          >
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
                isLight ? "bg-secondary" : "bg-foreground"
              } ${imageLoaded ? "opacity-0" : "opacity-100"}`}
              aria-hidden="true"
            >
              <span
                className={`select-none font-heading text-7xl font-medium lowercase blur-sm ${
                  isLight ? "text-foreground/15" : "text-background/20"
                }`}
              >
                ht
              </span>
            </div>

            {hasImage && (
              <motion.div className="absolute inset-0">
                <div className="absolute inset-0">
                  <img
                    src={image}
                    alt={`Proyecto ${project.name}`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        <div className="flex items-center justify-between gap-3 pt-4">
          <p
            className={`font-mono text-[15px] md:text-sm uppercase tracking-[0.01em] ${
              isLight ? "text-muted" : "text-background/70"
            }`}
          >
            {tags}
          </p>

          <span
            className={`shrink-0 border px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${
              isLight
                ? "border-foreground/20 text-muted"
                : "border-background/20 text-background/60"
            }`}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        <div className="flex justify-between gap-4 pt-2">
          <div>
            <h2
              className={`font-heading text-2xl font-normal tracking-tight transition-opacity duration-200 group-hover:opacity-80 group-focus-visible:opacity-80 ${
                isLight ? "text-foreground" : "text-background"
              }`}
            >
              {project.name}
            </h2>

            {project.accent && (
              <span
                className={`font-heading text-lg font-normal italic ${
                  isLight ? "text-muted" : "text-background/60"
                }`}
              >
                {project.accent}
              </span>
            )}
          </div>

          <ArrowUpRight
            aria-hidden="true"
            className={`mt-1 h-5 w-5 shrink-0 transition-opacity duration-200 group-hover:opacity-70 group-focus-visible:opacity-70 ${
              isLight ? "text-foreground" : "text-background"
            }`}
          />
        </div>
      </a>
    </motion.div>
  );
};