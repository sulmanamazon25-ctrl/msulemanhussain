import type { Locale } from "@/i18n/config";
import type { CapabilityGroup } from "./site";

const groupCopy: Record<string, Record<Locale, { name: string; skills: string[] }>> = {
  build: {
    en: {
      name: "BUILD",
      skills: [
        "Full-stack development",
        "SaaS",
        "Desktop apps",
        "Software architecture",
        "APIs",
        "Databases",
        "Cloud systems",
      ],
    },
    es: {
      name: "CONSTRUIR",
      skills: [
        "Desarrollo full-stack",
        "SaaS",
        "Apps de escritorio",
        "Arquitectura de software",
        "APIs",
        "Bases de datos",
        "Sistemas en la nube",
      ],
    },
  },
  ai: {
    en: {
      name: "AI",
      skills: [
        "AI products",
        "AI integrations",
        "BYOK / BYOA",
        "Voice AI",
        "AI automation",
        "Workflow automation",
      ],
    },
    es: {
      name: "IA",
      skills: [
        "Productos de IA",
        "Integraciones de IA",
        "BYOK / BYOA",
        "IA de voz",
        "Automatización con IA",
        "Automatización de flujos",
      ],
    },
  },
  grow: {
    en: {
      name: "GROW",
      skills: ["SEO", "Digital marketing", "Content systems", "Conversion optimization", "Multilingual growth"],
    },
    es: {
      name: "CRECER",
      skills: [
        "SEO",
        "Marketing digital",
        "Sistemas de contenido",
        "Optimización de conversión",
        "Crecimiento multilingüe",
      ],
    },
  },
  product: {
    en: {
      name: "PRODUCT",
      skills: [
        "Product strategy",
        "MVP development",
        "Startup building",
        "SaaS operations",
        "Desktop licensing",
      ],
    },
    es: {
      name: "PRODUCTO",
      skills: [
        "Estrategia de producto",
        "Desarrollo de MVP",
        "Construcción de startups",
        "Operación de SaaS",
        "Licencias de escritorio",
      ],
    },
  },
  design: {
    en: {
      name: "DESIGN",
      skills: ["UI/UX", "Product design", "Landing pages", "Interactive experiences"],
    },
    es: {
      name: "DISEÑO",
      skills: ["UI/UX", "Diseño de producto", "Landings", "Experiencias interactivas"],
    },
  },
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "build",
    name: "BUILD",
    accent: "#3d8bff",
    skills: [
      "Full-stack development",
      "SaaS",
      "Desktop apps",
      "Software architecture",
      "APIs",
      "Databases",
      "Cloud systems",
    ],
    relatedProductSlugs: ["downitx", "pinquill", "wasup"],
  },
  {
    id: "ai",
    name: "AI",
    accent: "#e85dff",
    skills: [
      "AI products",
      "AI integrations",
      "BYOK / BYOA",
      "Voice AI",
      "AI automation",
      "Workflow automation",
    ],
    relatedProductSlugs: ["wasup", "pinquill", "downitx"],
  },
  {
    id: "grow",
    name: "GROW",
    accent: "#5dff9a",
    skills: [
      "SEO",
      "Digital marketing",
      "Content systems",
      "Conversion optimization",
      "Multilingual growth",
    ],
    relatedProductSlugs: ["pickleball-deutsch", "pinquill"],
  },
  {
    id: "product",
    name: "PRODUCT",
    accent: "#ffb020",
    skills: [
      "Product strategy",
      "MVP development",
      "Startup building",
      "SaaS operations",
      "Desktop licensing",
    ],
    relatedProductSlugs: ["downitx", "wasup", "pinquill", "bokily"],
  },
  {
    id: "design",
    name: "DESIGN",
    accent: "#ff3d1f",
    skills: ["UI/UX", "Product design", "Landing pages", "Interactive experiences"],
    relatedProductSlugs: ["pinquill", "wasup", "pickleball-deutsch", "bokily"],
  },
];

export function capabilityGroupsFor(locale: Locale): CapabilityGroup[] {
  return capabilityGroups.map((group) => {
    const copy = groupCopy[group.id]?.[locale] ?? groupCopy[group.id]?.en;
    if (!copy) return group;
    return { ...group, name: copy.name, skills: copy.skills };
  });
}
