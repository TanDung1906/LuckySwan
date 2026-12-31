// Run: npm run make-voices. Makes the sound of every word and example in both accents, and skips what is there already.
// The free plan of Gemini has a limit for each day: run it again the next day when it stops. Needs ffmpeg.
import { existsSync } from "node:fs";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { db } from "../../database/pool.js";
import { storage } from "../../shared/storage.js";
import { type Accent, cut, saveMp3, soundPath, voices } from "./voices.js";

type Line = { id: number; text: string };
const models = ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]; // each has its own limit
const temp = join(storage, "words", "temp");
const size = { word: 160, example: 50 }; // lines in one recording
let made = 0;

async function record(lines: Line[], accent: Accent) {
  while (models.length) {
    const model = models[0];
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "", "Content-Type": "application/json" },
      signal: AbortSignal.timeout(180_000),
      body: JSON.stringify({
        model,
        input: [{ type: "user_input", content: [{ type: "text", text: lines.map(({ text }) => text).join(" <long pause> "), annotations: [{ type: "speech_metadata", style: "clear and even, like a dictionary recording" }] }] }],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice: voices[accent] }] },
      }),
    });
    const body = await response.json();
    const sound = body.steps?.flatMap((step: { content?: { data?: string }[] }) => step.content ?? []).find((one: { data?: string }) => one.data)?.data;
    if (sound) return Buffer.from(sound, "base64");
    const message = String(body.error?.message ?? response.status);
    if (response.status !== 429) throw new Error(message);
    const wait = Number(message.match(/retry in ([\d.]+)s/)?.[1] ?? 0);
    if (wait && wait < 65 && !/per ?day/i.test(JSON.stringify(body))) await new Promise((resolve) => setTimeout(resolve, wait * 1000 + 1000));
    else if (models[0] === model) {
      console.log(`${model}: ${message.slice(0, 160)}`);
      models.shift();
    }
  }
}

/** One recording for many lines, because the limit counts recordings. One that cannot be cut stays in the temp folder. */
async function make(lines: Line[], part: "word" | "example", accent: Accent) {
  const sound = await record(lines, accent);
  if (!sound) return;
  const file = join(temp, `${accent}-${part}-${lines[0].id}-${lines.length}.wav`);
  await writeFile(file, sound);
  const pieces = await cut(file, lines.length);
  if (!pieces) return;
  for (const [index, { id }] of lines.entries()) {
    const mp3 = `${file}.${id}.mp3`;
    await saveMp3(file, pieces[index], mp3);
    await rename(mp3, join(storage, soundPath(id, part, accent)));
  }
  await rm(file);
  made += lines.length;
  console.log(`${accent} ${part}: from ${lines[0].text} (${lines.length})`);
}

for (const folder of ["us", "uk", "temp"]) await mkdir(join(storage, "words", folder), { recursive: true });
const { rows } = await db.query<{ id: number; word: string; example: string }>("SELECT id, word, example FROM words WHERE NOT is_hidden ORDER BY position");
await db.end();
const jobs: (() => Promise<void>)[] = [];
for (const part of ["word", "example"] as const) {
  const lists = (["us", "uk"] as const).map((accent) => {
    const lines = rows.filter((row) => !existsSync(join(storage, soundPath(row.id, part, accent)))).map((row) => ({ id: row.id, text: part === "word" ? `${row.word}.` : row.example }));
    return Array.from({ length: Math.ceil(lines.length / size[part]) }, (_, index) => () => make(lines.slice(index * size[part], (index + 1) * size[part]), part, accent));
  });
  // One list of each accent in turn, so both grow together.
  for (let index = 0; index < Math.max(...lists.map((list) => list.length)); index++) jobs.push(...lists.flatMap((list) => list[index] ?? []));
}
const limit = Number(process.argv[2] ?? jobs.length); // a number makes only the first few, to try it
const line = jobs.slice(0, limit);
await Promise.all([1, 2].map(async () => {
  for (let job = line.shift(); job && models.length; job = line.shift()) await job().catch((error: Error) => console.log(`Skipped: ${error.message.slice(0, 200)}`));
}));
console.log(`${made} sounds made. ${line.length ? `${line.length} lists are left: run this again tomorrow.` : ""}`);
