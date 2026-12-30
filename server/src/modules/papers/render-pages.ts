// Runs in its own process, because drawing a page blocks everything else for a moment.
// render-pages.ts <file.pdf> <folder> [halves]
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as mupdf from "mupdf";

const [file, folder, halves] = process.argv.slice(2);
const width = 1500; // clear enough to read the small print

mkdirSync(folder, { recursive: true });
const pdf = mupdf.Document.openDocument(readFileSync(file), "application/pdf");
const total = pdf.countPages();
for (let index = 0; index < total; index++) {
  const name = String(index + 1).padStart(4, "0");
  draw(index, name, 0, 1);
  // A bit more than half each, so a column in the middle is whole in one of them.
  if (halves) {
    draw(index, `${name}-left`, 0, 0.54);
    draw(index, `${name}-right`, 0.46, 1);
  }
  process.send?.({ done: index + 1, total });
}

/** Draws the page between two points from left (0) to right (1), always at the same width. */
function draw(index: number, name: string, from: number, to: number) {
  const path = join(folder, `${name}.jpg`);
  if (existsSync(path)) return;
  const page = pdf.loadPage(index);
  const [left, top, right, bottom] = page.getBounds();
  const scale = width / ((right - left) * (to - from));
  const x = (left + (right - left) * from) * scale;
  const image = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [Math.floor(x), Math.floor(top * scale), Math.floor(x) + width, Math.ceil(bottom * scale)], false);
  image.clear(255);
  const device = new mupdf.DrawDevice(mupdf.Matrix.identity, image);
  page.run(device, mupdf.Matrix.scale(scale, scale));
  device.close();
  // Renamed only when complete, so a stopped run never leaves half a page.
  writeFileSync(`${path}.part`, image.asJPEG(80, false));
  renameSync(`${path}.part`, path);
  device.destroy();
  image.destroy();
  page.destroy();
}
