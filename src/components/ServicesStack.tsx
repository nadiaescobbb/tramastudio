import { useState } from "react";

const SERVICE_AREAS = [
  {
    id: "01",
    title: "Presencia Web y Consultas de Clientes",
    services: [
      {
        id: "01",
        title: "Sitios web y landing pages",
        description:
          "Diseñamos y desarrollamos sitios web para presentar tu negocio, explicar tus servicios y facilitar las consultas de tus clientes.",
      },
      {
        id: "02",
        title: "Tiendas y catálogos online",
        description:
          "Organizamos tus productos en un catálogo o tienda online para que tus clientes puedan conocer lo que ofrecés y consultar o comprar.",
      },
      {
        id: "03",
        title: "Rediseño de sitios web",
        description:
          "Revisamos tu sitio actual y mejoramos su estructura, contenido y navegación para que sea más claro y fácil de usar.",
      },
      {
        id: "04",
        title: "Programación de interfaces",
        description:
          "Desarrollamos en código diseños existentes o diseñados por HeyTrama, preparados para integrarse con otros sistemas.",
      },
    ],
  },
  {
    id: "02",
    title: "Productos Digitales y Sistemas a Medida",
    services: [
      {
        id: "05",
        title: "Aplicaciones y herramientas internas",
        description:
          "Desarrollamos aplicaciones, paneles y herramientas para organizar información y resolver tareas de tu negocio sin depender de planillas o procesos manuales.",
      },
      {
        id: "06",
        title: "Productos digitales a medida",
        description:
          "Diseñamos y programamos productos digitales desde cero, empezando por una primera versión que permita probar la idea antes de seguir invirtiendo.",
      },
    ],
  },
  {
    id: "03",
    title: "Definición y Diseño previo al desarrollo",
    services: [
      {
        id: "07",
        title: "Definición de proyectos",
        description:
          "Te ayudamos a definir qué necesitás, qué funciones son importantes y por dónde conviene empezar.",
      },
      {
        id: "08",
        title: "Diseño de interfaces y prototipos",
        description:
          "Diseñamos las pantallas y su funcionamiento para que puedas revisar y probar la propuesta antes de comenzar a programarla.",
      },
    ],
  },
];

export function ServicesStack() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      className="bg-[var(--heytrama-bone)] py-20 text-foreground md:py-28 heytrama-visual-scope"
      id="servicios"
      aria-labelledby="services-heading"
    >
      <div className="container-trama">
        <h2
          id="services-heading"
          className="mb-10 font-mono text-micro font-medium uppercase tracking-[0.01em] text-[var(--heytrama-charcoal)] md:mb-12"
        >
          Servicios
        </h2>

        {SERVICE_AREAS.map((area) => (
          <div key={area.id} className="mt-10 first:mt-0">
            <h3 className="mb-4 font-heading text-xl font-medium text-foreground md:text-2xl">
              {area.id} — {area.title}
            </h3>
            <div className="border-t border-[var(--heytrama-neutral-200)]">
              {area.services.map((service) => {
                const isActive = active === service.id;
                const triggerId = `service-trigger-${service.id}`;
                const detailsId = `service-details-${service.id}`;

                return (
                  <article
                    key={service.id}
                    className="border-b border-[var(--heytrama-neutral-200)] bg-[var(--heytrama-neutral-100)]"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_40px] items-center gap-x-3 py-5 md:grid-cols-[minmax(0,1fr)_48px] md:py-6">
                      <h4 className="min-w-0 font-heading text-[clamp(16px,5vw,22px)] font-medium leading-tight tracking-tight text-foreground md:text-2xl">
                        {service.title}
                      </h4>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={detailsId}
                        aria-label={`${isActive ? "Cerrar" : "Ampliar"} detalles de ${service.title}`}
                        onClick={() => setActive(isActive ? null : service.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:h-12 md:w-12"
                      >
                        <span
                          aria-hidden="true"
                          className="font-sans text-2xl font-light leading-none"
                        >
                          {isActive ? "−" : "+"}
                        </span>
                      </button>
                    </div>
                    <div
                      id={detailsId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isActive}
                      className="pb-6"
                    >
                      <p className="max-w-4xl text-base leading-relaxed text-foreground/75">
                        {service.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
