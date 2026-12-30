// Runs in its own process, like render-pages.ts. Saves the text of every page as a JSON list.
// page-texts.ts <file.pdf> <texts.json>
import { readFileSync, renameSync, writeFileSync } from "node:fs";
import * as mupdf from "mupdf";

const [file, target] = process.argv.slice(2);
const pdf = mupdf.Document.openDocument(readFileSync(file), "application/pdf");
const texts = Array.from({ length: pdf.countPages() }, (_, index) => pdf.loadPage(index).toStructuredText("").asText());
writeFileSync(`${target}.part`, JSON.stringify(texts));
renameSync(`${target}.part`, target);
