import { ProjectType } from "./projects";

export interface Category {
  slug: string;
  label: string;
  type: ProjectType;
}

/**
 * Menu / category taxonomy, mirroring the ProjectType filters already used
 * on the Work table. Each category gets its own landing page at /[slug].
 */
export const categories: Category[] = [
  { slug: "commercial", label: "Commercial", type: "Commercial" },
  { slug: "documentary", label: "Documentary", type: "Documentary" },
  { slug: "films", label: "Films", type: "Films" },
  { slug: "podcast", label: "Podcast", type: "Podcast" },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
