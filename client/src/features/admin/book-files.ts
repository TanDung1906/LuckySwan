export type Role = "reading" | "reading-answers" | "listening" | "listening-answers" | "transcript" | `${"explanation" | "script" | "audio"}-${string}`;
export type BookFiles = Partial<Record<Role, File>>;

/** The path inside the chosen folder, without the folder's own name. */
export const pathOf = (file: File) => file.webkitRelativePath.split("/").slice(1).join("/") || file.name;

/** The deepest folder that holds all the files, for when the admin chose the folder above the book. */
export function bookFolder(files: File[]): string[] {
  const [first = [], ...others] = files.map((file) => file.webkitRelativePath.split("/").slice(0, -1));
  const end = first.findIndex((part, index) => others.some((other) => other[index] !== part));
  return end < 0 ? first : first.slice(0, end);
}

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

/** "RC1- KEY.pdf", "LC 1 (SCRIPT AND KEY).pdf" or "Reading Test 10.pdf". A year is not the number of a test. */
const numberOf = (file: File) => /(\brc|\blc|reading|listening)\D*0?([1-9]\d?)(?!\d)/.exec(plain(file.name).replace(/20\d\d/g, "")) ?? undefined;

/** Finds the files by their names. The admin checks the result before anything is sent. */
export function recognise(files: File[]): BookFiles {
  // The name of the book's own folder says nothing about one file, such as "ETS2026+Answers".
  const depth = bookFolder(files).length;
  const nameIn = (file: File) => plain(file.webkitRelativePath.split("/").slice(depth).join("/"));
  const isForOneTest = (file: File) => /expla|giai thich|script/.test(nameIn(file)) && numberOf(file) !== undefined;
  const forOneTest = files.filter(isForOneTest).map((file) => {
    const [, skill, number] = numberOf(file)!;
    return [`${/rc|reading/.test(skill) ? "explanation" : "script"}-${number}`, file];
  });
  const find = (word: RegExp, isAnswers: boolean) =>
    files
      .filter((file) => !isForOneTest(file) && word.test(nameIn(file)) && /answer|key|dap an/.test(nameIn(file)) === isAnswers)
      // The real files are near the top of the folder, extras are deeper.
      .sort((a, b) => pathOf(a).split("/").length - pathOf(b).split("/").length || b.size - a.size)[0];
  return {
    ...Object.fromEntries(forOneTest),
    reading: find(/reading/, false),
    "reading-answers": find(/reading/, true),
    listening: find(/listening/, false),
    "listening-answers": find(/listening/, true),
    transcript: find(/transcript/, false),
  };
}

/** Finds the MP3 of each question, such as "Test 1/32-34.mp3" or "Test 1/E26-T01-32-34.mp3". */
export function recogniseAudio(files: File[]): BookFiles {
  return Object.fromEntries(
    files.flatMap((file) => {
      if (!/^[^.].*\.mp3$/i.test(file.name)) return []; // a Mac adds hidden files that start with a dot
      const name = plain(file.name).slice(0, -4);
      const test = /\bt(?:est)?\s*0?([1-9]\d?)(?!\d)/.exec(name)?.[1] ?? /\btest\s*0?([1-9]\d?)(?!\d)/.exec(plain(pathOf(file)))?.[1];
      const [, first, last] = /^\D*?0*(\d{1,3})(?:\s*[-_]\s*0*(\d{1,3}))?$/.exec(name.replace(/^.*\bt(est)?\s*\d+/, "")) ?? [];
      const isRight = test && Number(first) >= 1 && Number(last ?? first) <= 100 && Number(last ?? first) >= Number(first);
      return isRight ? [[`audio-${test}-${first}${last ? `-${last}` : ""}`, file]] : [];
    }),
  );
}

/** "ETS2026+Answers" becomes "ETS 2026". */
export const nameOf = (folder: string) =>
  folder.replace(/[+_-]+/g, " ").replace(/\b(answers?|keys?)\b/gi, "").replace(/([a-z])(\d)/gi, "$1 $2").replace(/\s+/g, " ").trim();

/** Sends one file. A connection that breaks for a moment is tried again, a file the server refuses is not. */
export async function sendFile(path: string, file: File, onProgress: (sent: number) => void, pause = 1000): Promise<void> {
  for (let attempt = 1; ; attempt++) {
    const { status, error } = await sendOnce(path, file, onProgress);
    if (status === 204) return;
    if (error) throw new Error(error);
    if (attempt === 4) throw new Error(`${file.name} was not copied (${status || "no connection"}). Press Import again, it continues where it stopped.`);
    await new Promise((resolve) => setTimeout(resolve, attempt * pause));
  }
}

/** XMLHttpRequest, because fetch cannot tell how much was sent. The status is 0 when the connection broke. */
function sendOnce(path: string, file: File, onProgress: (sent: number) => void): Promise<{ status: number; error?: string }> {
  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    request.open("PUT", path);
    request.setRequestHeader("Content-Type", "application/octet-stream");
    request.responseType = "json";
    request.upload.onprogress = (event) => onProgress(event.loaded);
    request.onload = () => resolve({ status: request.status, error: request.response?.error });
    request.onerror = () => resolve({ status: 0 });
    request.send(file);
  });
}
