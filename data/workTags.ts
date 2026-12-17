import { Project } from "@/data/projects";

/** Columns exported to the all-work spreadsheet (source of truth for curation tags). */
export const workTableExportColumns = [
  { key: "title", header: "Title", width: 32 },
  { key: "client", header: "Client", width: 28 },
  { key: "director", header: "Director", width: 28 },
  { key: "type", header: "Type", width: 14 },
  { key: "aspectRatio", header: "Aspect Ratio", width: 14 },
  { key: "genre", header: "Genre", width: 24 },
  { key: "length", header: "Length", width: 14 },
  { key: "tags", header: "Tags", width: 28 },
] as const;

export type WorkTableExportColumnKey =
  (typeof workTableExportColumns)[number]["key"];

function joinList(values?: string[]) {
  if (!values?.length) return undefined;
  return values.join(", ");
}

export function projectToWorkTableRow(project: Project) {
  return {
    Title: project.title,
    Client: project.client,
    Director: project.director,
    Type: project.type,
    "Aspect Ratio": project.aspectRatio,
    Genre: joinList(project.genre),
    Length: project.length ?? project.runtime,
    Tags: joinList(project.tags),
  };
}

/** Suggested values for Alison when filling the spreadsheet (not enforced). */
export const tagSuggestions = {
  aspectRatio: ["16:9", "9:16", "1:1", "4:5"],
  genre: [
    "fashion",
    "beauty",
    "automotive",
    "food",
    "tech",
    "finance",
    "retail",
    "sports",
    "comedy",
    "drama",
    "documentary",
  ],
  length: [":15", ":30", ":60", ":90", "short", "mid", "feature"],
  tags: [
    "vertical",
    "horizontal",
    "social",
    "brand",
    "product",
    "lifestyle",
    "celebrity",
    "animation",
    "vfx",
  ],
} as const;
