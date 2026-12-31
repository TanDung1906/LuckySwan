// Runs in its own process, like render-pages.ts. Cuts pictures out of scanned pages.
// cut-pictures.ts <JSON list of { from, box: [top, left, bottom, right], to }>
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import * as mupdf from "mupdf";

const cuts: { from: string; box: number[]; to: string }[] = JSON.parse(process.argv[2]);
for (const { from, box, to } of cuts) {
  const page = new mupdf.Image(readFileSync(from));
  const [width, height] = [page.getWidth(), page.getHeight()];
  const [top, left, bottom, right] = box.map((edge, index) => Math.round((edge / 1000) * (index % 2 ? width : height)));
  const picture = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [left, top, right, bottom], false);
  picture.clear(255);
  const device = new mupdf.DrawDevice(mupdf.Matrix.identity, picture);
  device.fillImage(page, mupdf.Matrix.scale(width, height), 1);
  device.close();
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(`${to}.part`, picture.asJPEG(88, false));
  renameSync(`${to}.part`, to);
}
