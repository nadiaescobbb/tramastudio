import { useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Nav } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects, waLink } from "@/data/projects";
import { setSeo } from "@/lib/seo";

const CATEGORIES = [
  "TODOS",
  "SITIOS WEB",
  "LANDING PAGES",
  "REDISEÑO UX/UI",
  "FRONTEND",
  "WEB APPS",
  "MVPS",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("TODOS");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setSeo({
      title: "Proyectos — HeyTrama | Productos Digitales y Software",
      description:
        "Explorá nuestro portafolio de sitios web, e-commerce y aplicaciones digitales diseñadas y construidas para marcas reales.",
      path: "/proyectos",
    });
  }, []);

  const normalizedFilter = activeFilter.toLowerCase();

  const filteredProjects =
    activeFilter === "TODOS"
      ? projects
      : projects.filter((project) => {
          const matchesCategory = project.category
            .toLowerCase()
            .includes(normalizedFilter);

          const matchesTag = project.tags.some(
            (tag) => tag.toLowerCase() === normalizedFilter,
          );

          return matchesCategory || matchesTag;
        });

  const resultsAnnouncement =
    filteredProjects.length === 0
      ? "No se encontraron proyectos"
      : filteredProjects.length === 1
        ? "Se encontró 1 proyecto"
        : `Se encontraron ${filteredProjects.length} proyectos`;

  return (
    <div className="relative min-h-screen bg-foreground text-white selection:bg-[hsl(var(--accent))] selection:text-white overflow-x-hidden">
      <Nav variant="dark-transparent" />

      {/* Hero con video de fondo */}
      <section className="relative isolate flex min-h-[58vh] flex-col items-center justify-center overflow-hidden bg-foreground px-6 pb-10 pt-28 md:min-h-[72vh]">
        {!shouldReduceMotion && (
          <video
            className="absolute inset-0 z-0 h-full w-full object-cover grayscale"
            src="/videos/banner-proyectos.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-foreground/65"
          aria-hidden="true"
        />

        <div className="relative z-10 px-6 text-center">
          <Reveal>
            <h1 className="font-heading text-[clamp(4rem,9.5vw,10rem)] font-normal uppercase leading-[0.9] tracking-tight text-white">
              PROYECTOS
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Proyectos y filtros */}
      <section
        className="projects"
        aria-label="Proyectos de HeyTrama"
        style={{ backgroundColor: "hsl(var(--foreground))" }}
      >
        <div
          className="projects-selectors relative z-10 !mb-0 flex flex-wrap gap-2.5 bg-foreground px-6 pb-12 pt-6 md:px-12 lg:px-16"
          role="group"
          aria-label="Filtrar proyectos"
          data-fade-in-item
        >
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                data-theme="clear"
                data-filter-target={category.toLowerCase()}
                data-filter-status={isActive ? "active" : "not-active"}
                onClick={() => setActiveFilter(category)}
                className={`rounded-full border px-5 py-2.5 text-[15px] md:text-sm uppercase tracking-[0.01em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background ${
                  isActive
                    ? "--is-active bg-white border-white text-black"
                    : "bg-[#111] border-white/15 text-white/60 hover:border-white/30 hover:bg-white/10 hover:text-white"
                }`}
                aria-pressed={isActive}
              >
                <span
                  className="btn__text"
                  data-active={isActive}
                  translate="no"
                >
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status">
          {resultsAnnouncement}
        </p>

        <div className="grid grid-cols-1 gap-8 px-6 md:grid-cols-2 md:px-12 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <p className="py-16 text-center font-sans text-[15px] md:text-sm text-white/70">
            No hay proyectos en esta categoría por el momento.
          </p>
        )}
      </section>

      {/* Cierre y contacto */}
      <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-foreground px-6 py-24 pb-32 md:py-32">
        <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
          <h2 className="font-heading text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.9] tracking-tighter text-white">
            ¿Tenés una idea que
            <br />
            <span className="font-heading font-light italic">
              merece existir?
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-[15px] md:text-sm leading-[1.6] tracking-normal text-white/70 md:text-lg">
            Diseñamos y construimos productos digitales que funcionan.
            Contanos tu proyecto.
          </p>

          <a
            href={waLink("Hola, quiero contarles sobre mi proyecto.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-white bg-white px-8 py-4 text-[15px] md:text-sm font-medium uppercase tracking-[0.01em] text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            <span>HABLEMOS</span>
          </a>
        </div>

        <div className="absolute bottom-0 left-0 right-0 flex flex-col items-start justify-between gap-2 px-6 py-5 text-[15px] md:flex-row md:items-center md:px-12 md:text-sm uppercase tracking-[0.01em] text-white/70">
          <span>
            © {new Date().getFullYear()} HeyTrama. Todos los derechos
            reservados.
          </span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="shrink-0 transition-colors hover:text-white/60"
          >
            Argentina — Scroll top
          </button>
        </div>
      </section>
    </div>
  );
}
