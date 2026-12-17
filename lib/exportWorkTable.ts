import * as XLSX from "xlsx";
import { projects } from "@/data/projects";
import {
  projectToWorkTableRow,
  tagSuggestions,
  workTableExportColumns,
} from "@/data/workTags";

function buildTagGuideRows() {
  const maxRows = Math.max(
    tagSuggestions.aspectRatio.length,
    tagSuggestions.genre.length,
    tagSuggestions.length.length,
    tagSuggestions.tags.length
  );

  return Array.from({ length: maxRows }, (_, index) => ({
    "Aspect Ratio": tagSuggestions.aspectRatio[index] ?? "",
    Genre: tagSuggestions.genre[index] ?? "",
    Length: tagSuggestions.length[index] ?? "",
    Tags: tagSuggestions.tags[index] ?? "",
  }));
}

export function buildWorkTableRows() {
  return projects.map(projectToWorkTableRow);
}

export function buildWorkTableWorkbook() {
  const worksheet = XLSX.utils.json_to_sheet(buildWorkTableRows());
  worksheet["!cols"] = workTableExportColumns.map((column) => ({
    wch: column.width,
  }));

  const guideSheet = XLSX.utils.json_to_sheet(buildTagGuideRows());
  guideSheet["!cols"] = [{ wch: 14 }, { wch: 24 }, { wch: 14 }, { wch: 28 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "All Work");
  XLSX.utils.book_append_sheet(workbook, guideSheet, "Tag suggestions");
  return workbook;
}

export function workTableToUint8Array() {
  const buffer = XLSX.write(buildWorkTableWorkbook(), {
    type: "buffer",
    bookType: "xlsx",
  }) as Buffer;

  return new Uint8Array(buffer);
}
