
import { useEffect, useRef, type CSSProperties } from "react";

const steps = [
  {
    name: "Entender",
    description:
      "Conversamos sobre tu negocio, qué necesitás resolver y a quién querés llegar. Antes de pensar en una solución, entendemos el problema.",
    layout: "methodology-step-01",
  },
  {
    name: "Estructurar",
    description:
      "Definimos qué tiene que incluir el proyecto, cómo se va a organizar y qué funciones necesita. Así sabemos qué vamos a construir antes de empezar.",
    layout: "methodology-step-02",
  },
  {
    name: "Diseñar",
    description:
      "Diseñamos las pantallas, organizamos la información y definimos cómo se va a usar. Cada decisión visual responde a lo que necesita el proyecto.",
    layout: "methodology-step-03",
  },
  {
    name: "Construir",
    description:
      "Programamos el proyecto, conectamos lo que necesita y comprobamos que funcione correctamente. Después lo publicamos para que puedas empezar a usarlo.",
    layout: "methodology-step-04",
  },
] as const;

export default function Metodologia() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;

    if (!grid || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    grid.querySelectorAll<HTMLElement>("[data-bento-reveal]").forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="proceso"
      className="bg-[var(--heytrama-bone)] py-24 heytrama-visual-scope"
      aria-labelledby="process-heading"
    >
      <h2 id="process-heading" className="sr-only">
        Proceso de trabajo
      </h2>

      <div className="container-trama">
        <header className="mb-6 md:mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.01em] text-[#111111]">
            Cómo trabajamos
          </p>
        </header>

        <div
          ref={gridRef}
          className="methodology-bento-grid"
        >
          {steps.map((step, index) => (
            <article
              key={step.name}
              data-bento-reveal
              style={{ "--stagger": `${index * 80}ms` } as CSSProperties}
              className={`methodology-bento-card ${step.layout} flex min-w-0 flex-col justify-between gap-6 bg-[var(--heytrama-neutral-100)]`}
            >
              <h3 className="font-heading text-xl font-medium leading-tight text-[#111111] md:text-2xl">
                {step.name}
              </h3>

              <p className="max-w-prose font-sans text-sm leading-relaxed text-[#111111]/75 md:text-base">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .methodology-bento-grid {
          grid-template-areas:
            "step-01 step-01 step-01 step-01 step-01 step-01 step-01 step-02 step-02 step-02 step-02 step-02"
            "step-03 step-03 step-03 step-03 step-03 step-04 step-04 step-04 step-04 step-04 step-04 step-04";
          display: grid;
          min-height: 548px;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(270px, 1fr));
          gap: 8px;
          --puzzle-tab-size: 36px;
          --puzzle-tab-offset: -22px;
        }

        .methodology-step-01 { grid-area: step-01; }
        .methodology-step-02 { grid-area: step-02; }
        .methodology-step-03 { grid-area: step-03; }
        .methodology-step-04 { grid-area: step-04; }

        .methodology-bento-card {
          position: relative;
          min-height: 270px;
          overflow: visible;
          border: 1px solid var(--heytrama-neutral-200);
          border-radius: 20px;
          padding: 48px;
          opacity: 1;
        }

        .methodology-bento-card::before,
        .methodology-bento-card::after {
          position: absolute;
          width: var(--puzzle-tab-size);
          height: var(--puzzle-tab-size);
          border-radius: 50%;
          border: 1px solid var(--heytrama-neutral-200);
          box-sizing: border-box;
          content: "";
          pointer-events: none;
        }

        .methodology-bento-card::before {
          z-index: 3;
          background: var(--heytrama-neutral-100);
        }

        .methodology-bento-card::after {
          z-index: 2;
          background: var(--heytrama-bone);
        }

        .methodology-step-01 { padding-right: 64px; padding-bottom: 64px; }
        .methodology-step-01::before { top: 50%; right: var(--puzzle-tab-offset); transform: translateY(-50%); }
        .methodology-step-01::after { right: 50%; bottom: var(--puzzle-tab-offset); transform: translateX(50%); }

        .methodology-step-02 { padding-bottom: 48px; padding-left: 64px; }
        .methodology-step-02::before { bottom: var(--puzzle-tab-offset); left: 50%; transform: translateX(-50%); }
        .methodology-step-02::after { top: 50%; left: var(--puzzle-tab-offset); transform: translateY(-50%); }

        .methodology-step-03 { padding-top: 48px; padding-right: 64px; }
        .methodology-step-03::before { top: var(--puzzle-tab-offset); left: 70%; transform: translateX(-50%); }
        .methodology-step-03::after { top: 50%; right: var(--puzzle-tab-offset); transform: translateY(-50%); }

        .methodology-step-04 { padding-top: 64px; padding-left: 48px; }
        .methodology-step-04::before { top: 50%; left: var(--puzzle-tab-offset); transform: translateY(-50%); }
        .methodology-step-04::after { top: var(--puzzle-tab-offset); left: 64.2857%; transform: translateX(-50%); }

        .methodology-bento-card.is-visible {
          animation: methodology-bento-enter 420ms ease both;
          animation-delay: var(--stagger, 0ms);
        }

        @keyframes methodology-bento-enter {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @media (min-width: 768px) {
          .methodology-step-01 { padding-right: 64px; padding-bottom: 64px; }
          .methodology-step-02 { padding-bottom: 48px; padding-left: 64px; }
          .methodology-step-03 { padding-top: 48px; padding-right: 64px; }
          .methodology-step-04 { padding-top: 64px; padding-left: 48px; }

          .methodology-bento-card h3 {
            font-size: 24px;
          }
        }

        @media (max-width: 767px) {
          .methodology-bento-grid {
            min-height: 600px;
            grid-template-rows: repeat(2, minmax(297px, 1fr));
            gap: 6px;
            --puzzle-tab-size: 30px;
            --puzzle-tab-offset: -18px;
          }

          .methodology-bento-card {
            min-height: 288px;
            border-radius: 12px;
            padding: 24px 16px;
          }

          .methodology-bento-card h3 {
            font-size: 20px;
          }

          .methodology-bento-card p {
            font-size: 14px;
          }

          .methodology-step-01 { padding-right: 24px; padding-bottom: 32px; }
          .methodology-step-02 { padding-bottom: 24px; padding-left: 24px; }
          .methodology-step-03 { padding-top: 24px; padding-right: 24px; }
          .methodology-step-04 { padding-top: 32px; padding-left: 24px; }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .methodology-bento-grid {
            min-height: 500px;
            grid-template-rows: repeat(2, minmax(246px, 1fr));
          }

          .methodology-bento-card {
            padding: 32px;
          }

          .methodology-step-01 { padding-right: 48px; padding-bottom: 48px; }
          .methodology-step-02 { padding-bottom: 32px; padding-left: 48px; }
          .methodology-step-03 { padding-top: 32px; padding-right: 48px; }
          .methodology-step-04 { padding-top: 48px; padding-left: 32px; }
        }

        @media (min-width: 1024px) {
          .methodology-bento-grid {
            min-height: 548px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .methodology-bento-card {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
