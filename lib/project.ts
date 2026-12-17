import { Project, ProjectPresentation } from "@/data/projects";

export interface Credit {
  label: string;
  value: string;
  href?: string;
}

export function getProjectPresentation(project: Project): ProjectPresentation {
  if (project.presentation) return project.presentation;
  if (project.type === "Commercial") return "commercial";
  if (project.trailerOnly || /trailer/i.test(project.title)) return "trailer";
  if (project.type === "Films" || project.type === "Documentary") return "film";
  return "film";
}

export function getProjectSummary(
  project: Project,
  presentation: ProjectPresentation
): string | undefined {
  if (project.blurb) return project.blurb;
  if (presentation === "commercial") return undefined;
  return project.description;
}

export function displayCredit(value?: string) {
  if (!value || value === "\u2014" || value === "—") return undefined;
  return value;
}

export function buildProjectCredits(
  project: Project,
  presentation: ProjectPresentation
): Credit[] {
  const credits: Credit[] = [];
  const add = (label: string, value?: string, href?: string) => {
    if (value) credits.push({ label, value, href });
  };

  if (presentation === "commercial") {
    add("Client", displayCredit(project.client));
    add("Director", displayCredit(project.director));
    add("Agency", displayCredit(project.agency));
    return credits;
  }

  add("Director", displayCredit(project.director));
  add("Cinematographer", displayCredit(project.cinematographer));

  if (presentation === "trailer") {
    if (project.runtime) {
      add("Full film runtime", `${project.runtime} (off-site)`);
    }
    const watchUrl = project.watchUrl ?? project.externalUrl;
    if (watchUrl) {
      add("Full film", project.watchLabel ?? "Watch full film", watchUrl);
    }
  } else if (project.runtime) {
    add("Runtime", project.runtime);
  }

  return credits;
}
