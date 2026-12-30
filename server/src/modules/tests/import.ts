// npm run import-test toeic/ets-2023-test-1
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { db } from "../../database/pool.js";
import { parseAnswerKey } from "./answer-key.js";
import { saveToeicTest } from "./save-test.js";
import { storage } from "../../shared/storage.js";

const folder = process.argv[2]?.replaceAll("\\", "/").replace(/^storage\//, "").replace(/\/$/, "");
try {
  if (!folder?.startsWith("toeic/")) throw new Error("Name a folder in storage, for example: npm run import-test toeic/ets-2023-test-1");
  for (const file of ["listening.pdf", "reading.pdf", "answers.txt"]) {
    if (!existsSync(join(storage, folder, file))) throw new Error(`storage/${folder}/${file} is missing`);
  }
  const key = parseAnswerKey(readFileSync(join(storage, folder, "answers.txt"), "utf8"));
  const hasAudio = existsSync(join(storage, folder, "audio.mp3"));
  await saveToeicTest({
    title: folder.slice("toeic/".length),
    key,
    listeningPath: `${folder}/listening.pdf`,
    readingPath: `${folder}/reading.pdf`,
    audioPath: hasAudio ? `${folder}/audio.mp3` : null,
  });
  console.log(`Saved ${key.size} answers. This is now the TOEIC placement test.`);
  if (key.size < 200) console.log(`A full test has 200 answers. ${200 - key.size} are missing.`);
  if (!hasAudio) console.log("There is no audio.mp3, so the Listening part has no sound.");
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
} finally {
  await db.end();
}
