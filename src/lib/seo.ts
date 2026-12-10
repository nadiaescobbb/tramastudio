const SITE_URL = "https://www.heytrama.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-heytrama.jpg`;

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  ogDescription?: string;
  noindex?: boolean;
};

const setMeta = (
  selector: string,
  attribute: "content" | "href",
  value: string,
) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    const match = selector.match(/^(meta|link)\[(name|property|rel)="([^"]+)"\]$/);

    if (!match) {
      throw new Error(`Unsupported SEO selector: ${selector}`);
    }

    element = document.createElement(match[1]);
    element.setAttribute(match[2], match[3]);
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
};

export const setSeo = ({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  imageAlt = "HeyTrama — Estrategia, diseño y desarrollo web.",
  ogDescription,
  noindex = false,
}: SeoInput) => {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  document.title = title;

  setMeta('meta[name="description"]', "content", description);
  setMeta(
    'meta[name="robots"]',
    "content",
    noindex ? "noindex,follow" : "index,follow",
  );
  setMeta('link[rel="canonical"]', "href", url);

  setMeta('meta[property="og:title"]', "content", title);
  setMeta(
    'meta[property="og:description"]',
    "content",
    ogDescription || description,
  );
  setMeta('meta[property="og:url"]', "content", url);
  setMeta('meta[property="og:type"]', "content", "website");
  setMeta('meta[property="og:site_name"]', "content", "HeyTrama");
  setMeta('meta[property="og:image"]', "content", image);
  setMeta('meta[property="og:image:alt"]', "content", imageAlt);
  setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('meta[name="twitter:description"]', "content", description);
  setMeta('meta[name="twitter:image"]', "content", image);
};