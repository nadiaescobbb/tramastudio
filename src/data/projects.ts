export type Project = {
  slug: string;
  name: string;
  accent: string;
  format: string;
  category: string;
  tags: string[];
  image: string;
  demoUrl: string;
  status: "maqueta" | "en-desarrollo" | "publicado";
};

export const projects: Project[] = [
  {
    slug: "famvar",
    name: "FAMVAR",
    accent: "E-Commerce",
    format: "Catálogo + tienda online",
    category: "E-Commerce",
    tags: ["Sitios web", "Web Apps", "Frontend", "MVPs"],
    image: "",
    demoUrl: "https://famvar.vercel.app/",
    status: "en-desarrollo",
  },
  {
    slug: "joyeria-cuore",
    name: "CUORE",
    accent: "UX/UI + Frontend",
    format: "Sitio web - Catálogo digital",
    category:"Joyería y relojería",
    tags: [
      "UX/UI",
      "Diseño web",
      "Frontend",
      "Responsive",
      "Optimización",
    ],
    image: "/assets/home-nav.png",
    demoUrl: "https://www.xn--joyerarelojeracuore-p1bi.com/",
    status: "publicado",
  },
];

export const homeProjects: Project[] = projects
  .filter((project) => project.slug === "joyeria-cuore")
  .map((project) => ({
    ...project,
    accent: "",
    format: "Sitio web y catálogo digital",
  }));

export const WHATSAPP_BASE = "https://wa.me/5493625142700";

export const waLink = (text: string) =>
  `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;