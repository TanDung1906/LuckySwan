import { execFile } from "node:child_process";
import { promisify } from "node:util";

/** The voices of the Gemini library: General American, and the south of England, the closest it has to modern RP. */
export const voices = { us: "erinome", uk: "en-gb-training-2" } as const;
export type Accent = keyof typeof voices;
export const isAccent = (value: unknown): value is Accent => value === "us" || value === "uk";

/** Where the sound of a word, or of its example, is in the storage folder. */
export const soundPath = (wordId: number | string, part: "word" | "example", accent: Accent) => `words/${accent}/${wordId}-${part}.mp3`;

const run = promisify(execFile);

/** Reads the output of ffmpeg's silencedetect. Returns where each piece starts and ends, in seconds. */
export function findPieces(output: string) {
  const starts = [...output.matchAll(/silence_start: (-?[\d.]+)/g)].map((match) => Number(match[1]));
  const ends = [...output.matchAll(/silence_end: ([\d.]+)/g)].map((match) => Number(match[1]));
  const [, hours, minutes, seconds] = output.match(/Duration: (\d+):(\d+):([\d.]+)/) ?? [];
  const total = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
  return [0, ...ends].map((from, index) => ({ from, to: starts[index] ?? total })).filter(({ from, to }) => to - from > 0.15);
}

/** Cuts one recording at its long silences. Tries what counts as long until there are as many pieces as lines. */
export async function cut(file: string, lines: number) {
  const counts: number[] = [];
  for (const noise of [-40, -35, -45]) {
    for (const silence of [0.6, 0.5, 0.7, 0.4, 0.8, 0.9, 0.3]) {
      const { stderr } = await run("ffmpeg", ["-hide_banner", "-i", file, "-af", `silencedetect=noise=${noise}dB:d=${silence}`, "-f", "null", "-"]);
      const pieces = findPieces(stderr);
      if (pieces.length === lines) return pieces;
      counts.push(pieces.length);
    }
  }
  console.log(`Found ${[...new Set(counts)].join(", ")} pieces for ${lines} lines: ${file}`);
}

/** Saves a piece as a small mp3, all equally loud, with a little air around it. */
export const saveMp3 = (file: string, { from, to }: { from: number; to: number }, target: string) =>
  run("ffmpeg", ["-v", "error", "-y", "-ss", String(Math.max(0, from - 0.08)), "-to", String(to + 0.15), "-i", file, "-af", "loudnorm=I=-18:TP=-2,aresample=24000", "-b:a", "48k", "-ac", "1", target]);
