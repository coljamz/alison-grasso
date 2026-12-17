import { writeFileSync } from "fs";
import { join } from "path";
import * as XLSX from "xlsx";
import { buildWorkTableWorkbook } from "../lib/exportWorkTable";

const outputPath = join(process.cwd(), "public", "all-work.xlsx");

writeFileSync(outputPath, XLSX.write(buildWorkTableWorkbook(), { type: "buffer" }));
console.log(`Wrote ${outputPath}`);
