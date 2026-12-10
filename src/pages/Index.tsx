import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { homeProjects, waLink } from "@/data/projects";
import Metodologia from "@/components/Metodologia";
import { ServicesStack } from "@/components/ServicesStack";
import { setSeo } from "@/lib/seo";
import { ProjectCard } from "@/components/ProjectCard";
import MascotaTrama from "@/components/MascotaTrama";

const FAQS = [
  {
    q: "¿Qué tipo de proyectos hacen?",
    body: "Diseñamos y desarrollamos sitios web, tiendas online, catálogos, aplicaciones y herramientas para negocios. También podemos ayudarte a definir y diseñar un proyecto antes de empezar a programarlo.",
  },
  {
    q: "¿Tengo que tener definida la idea?",
    body: "No. Podés contarnos qué necesitás resolver, aunque todavía no sepas exactamente qué construir. Te ayudamos a ordenar la idea y definir por dónde empezar.",
  },
  {
    q: "¿Ustedes diseñan y desarrollan?",
    body: "Sí. Me encargo del diseño y del desarrollo del proyecto, desde la organización inicial hasta la programación. Si ya tenés un diseño, también puedo trabajar directamente sobre su implementación.",
  },
  {
    q: "¿Trabajan con empresas o también con emprendedores?",
    body: "Trabajo con negocios, empresas, profesionales independientes y emprendimientos. Cada proyecto se organiza según lo que necesitás y el alcance que tenga.",
  },
  {
    q: "¿Qué pasa si no sé cuánto cuesta mi proyecto?",
    body: "Es normal no tener un presupuesto definido al principio. Primero necesito entender qué querés hacer y qué necesitás resolver. Después te envío una propuesta con el alcance, los tiempos y el precio para que puedas evaluarla antes de decidir.",
  },
];

const Index = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setSeo({
      title: "HeyTrama — Sitios web y software para negocios",
      description:
        "Diseñamos y programamos sitios web, tiendas online y sistemas a medida para negocios y profesionales de Argentina.",
      path: "/",
    });

    const hash = window.location.hash.slice(1);

    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[hsl(var(--accent))] selection:text-white overflow-x-clip">
      <Nav />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-start relative flex min-h-[100svh] flex-col overflow-x-clip pt-20 pb-12">
        <div className="hm-inner">
          {/* Mismo contenedor que el resto de la página: el borde izquierdo queda alineado */}
          <div className="container-trama hero-content-layout relative z-10">
            <div className="max-w-[576px] heytrama-visual-scope heytrama-home-hero-copy">
              <h1 className="font-heading font-medium leading-[1.08] tracking-tight text-foreground [font-size:clamp(26px,5.4vw,64px)]">
                <span
                  className="block animate-reading-text lg:whitespace-nowrap"
                  style={{ animationDelay: "0ms" }}
                >
                  primero entendemos
                </span>
                <span
                  className="block animate-reading-text lg:whitespace-nowrap"
                  style={{ animationDelay: "20ms" }}
                >
                  el problema.
                </span>
                <span
                  className="block animate-reading-text lg:whitespace-nowrap"
                  style={{ animationDelay: "40ms" }}
                >
                  después lo diseñamos
                </span>
                <span
                  className="block animate-reading-text lg:whitespace-nowrap"
                  style={{ animationDelay: "60ms" }}
                >
                  y lo programamos.
                </span>
              </h1>

              <div className="hero-copy-bottom">
                <p className="mt-7 max-w-[448px] font-sans text-[14px] leading-relaxed text-muted [text-wrap:balance] sm:text-lg md:mt-8">
                  Trabajamos con negocios y profesionales para definir, diseñar y
                  desarrollar sitios web y herramientas digitales que respondan a
                  lo que necesitan.
                </p>

                {/* CTAs: sin cambios */}
                <div
                  className="flex flex-col items-start gap-5 pt-8 sm:flex-row sm:items-center sm:gap-8 sm:pt-10 animate-reading-text"
                  style={{ animationDelay: "80ms" }}
                >
                  <a
                    href={waLink(
                      "Hola, vi HeyTrama y quiero contarte sobre mi proyecto."
                    )}
                    className="hero-primary-cta group px-7 py-4 text-[clamp(12px,3.8vw,14px)] sm:text-sm md:text-base"
                  >
                    <span>Contar mi proyecto</span>
                  </a>

                  <Link
                    to="/proyectos"
                    className="group inline-flex items-center gap-2 py-2 font-sans text-[15px] md:text-base font-medium tracking-[0.01em] text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <span className="relative py-1">
                      Ver proyectos
                      <span
                        className="absolute inset-x-0 bottom-0 h-px bg-current opacity-30"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform [transition-duration:250ms] [transition-timing-function:var(--ease-standard)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="hm-host" aria-hidden="true">
              <MascotaTrama size={600} disableIntroOnMobile />
            </div>
          </div>
        </div>
      </section>

      {/* ── METODOLOGÍA / NUESTRO PROCESO ─────────────────────── */}
      <Metodologia />

      {/* ── SERVICIOS STACKED ────────────────────────────────────── */}
      <ServicesStack />

      {/* ── PROYECTOS ───────────────────────────────────────────── */}
      <section
        className="bg-[var(--heytrama-charcoal)] py-20 text-[var(--heytrama-bone)] md:py-28 heytrama-visual-scope"
        id="proyectos"
      >
        <div className="container-trama">
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-bone)]">
                TRABAJO SELECCIONADO
              </p>
              <h2 className="mt-4 font-heading text-4xl font-normal tracking-tight text-[var(--heytrama-bone)] sm:text-5xl">
                Proyectos
              </h2>
            </div>
            <Link
              to="/proyectos"
              className="inline-flex items-center gap-2 py-2 font-sans text-[15px] font-medium text-[var(--heytrama-bone)] transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--heytrama-bone)] md:text-base"
            >
              Ver todos los proyectos
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            {homeProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PREGUNTAS FRECUENTES ─────────────────────────────────── */}
      <section
        className="relative py-20 md:py-28 bg-[var(--heytrama-bone)] heytrama-visual-scope"
        id="preguntas"
      >
        {/* Fondo sutil */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none heytrama-decorative-background">
          <div
            className="w-full h-full bg-cover bg-center opacity-20 mix-blend-multiply blur-[20px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%,black_80%,transparent_100%)]"
            style={{ backgroundImage: "url('/faq-.avif')" }}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[720px] px-6">
          <Reveal>
            <div className="font-sans text-[15px] md:text-sm font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)]">
              PREGUNTAS FRECUENTES
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="h-section mt-4 mb-16 font-normal">
              Antes de empezar.
            </h2>
          </Reveal>

          {/* Acordeón de preguntas */}
          <div className="divide-y divide-border/40 border-t border-border/40">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              const triggerId = `faq-trigger-${i}`;
              const contentId = `faq-content-${i}`;
              const formattedIndex = String(i + 1).padStart(2, "0");

              return (
                <Reveal key={item.q} delay={i * 80}>
                  <div className="border-b border-border/40 last:border-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heytrama-charcoal)] rounded-sm transition-colors"
                    >
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="w-12 flex-shrink-0 font-heading text-[40px] font-normal leading-none text-[var(--heytrama-neutral-600)]">
                          {formattedIndex}
                        </span>

                        <h3
                          className={`font-heading text-xl md:text-2xl tracking-tight font-medium transition-colors duration-300 ${
                            isOpen
                              ? "text-[var(--heytrama-charcoal)]"
                              : "text-foreground group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                          }`}
                        >
                          {item.q}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center ml-4 font-sans text-xl font-light leading-none text-foreground/70 group-hover:text-[var(--heytrama-charcoal)] group-focus-visible:text-[var(--heytrama-charcoal)]"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className="grid transition-[grid-template-rows,opacity] duration-300"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                        transitionTimingFunction:
                          "var(--ease-standard, cubic-bezier(0.2, 0, 0, 1))",
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="text-base md:text-lg leading-relaxed text-foreground max-w-2xl font-light pt-1 pb-6 pl-16 md:pl-[72px]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────────────── */}
      <section
        className="relative py-20 md:py-28 bg-[var(--heytrama-bone)] heytrama-visual-scope"
        id="contacto"
      >
        {/* Fondos adaptativos */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none heytrama-decorative-background">
          <div
            className="w-full h-full bg-cover bg-center opacity-25 mix-blend-multiply blur-[15px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_100%)] md:hidden"
            style={{ backgroundImage: "url('/contact-portrait.avif')" }}
            aria-hidden="true"
          />
          <div
            className="hidden w-full h-full bg-cover bg-center opacity-25 mix-blend-multiply blur-[15px] [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_100%)] md:block"
            style={{ backgroundImage: "url('/contact-.avif')" }}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[720px] px-6">
          <Reveal>
            <div className="mb-8">
              <span className="font-sans text-micro font-medium uppercase text-[var(--heytrama-charcoal)]">
                CONTACTO
              </span>
              <h2 className="h-section mt-4 leading-tight font-normal">
                Contanos qué necesitás resolver.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-foreground/80">
                Completá el formulario y me pondré en contacto para conocer
                mejor tu proyecto.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>

        </div>
      </section>

      <Footer editorialHome />
    </div>
  );
};

export default Index;