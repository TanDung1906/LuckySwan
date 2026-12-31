import assert from "node:assert/strict";
import { test } from "node:test";
import { bookFolder, nameOf, recognise, recogniseAudio, sendFile } from "./book-files";

const found = (...paths: string[]) => {
  const files = paths.map((path) => ({ webkitRelativePath: path, name: path.split("/").at(-1), size: 1 }) as File);
  const roles = Object.entries(recognise(files)).flatMap(([role, file]) => (file ? [[role, file.webkitRelativePath.split("/").at(-1)]] : []));
  return { name: nameOf(bookFolder(files).at(-1) ?? ""), ...Object.fromEntries(roles) };
};

test("finds every file that follows the names in the README", () => {
  const paths = ["READING.pdf", "READING ANSWERS.pdf", "LISTENING.pdf", "LISTENING ANSWERS.pdf", "EXPLAIN/RC1.pdf", "EXPLAIN/RC10.pdf", "EXPLAIN/LC1.pdf", "EXPLAIN/LC10.pdf"];
  const expected = {
    name: "ETS 2026", reading: "READING.pdf", "reading-answers": "READING ANSWERS.pdf", listening: "LISTENING.pdf", "listening-answers": "LISTENING ANSWERS.pdf",
    "explanation-1": "RC1.pdf", "explanation-10": "RC10.pdf", "script-1": "LC1.pdf", "script-10": "LC10.pdf",
  };
  assert.deepEqual(found(...paths.map((path) => `ETS 2026/${path}`)), expected);
  assert.deepEqual(found(...paths.map((path) => `Books/ETS 2026/${path}`)), expected); // the folder above was chosen
});

test("finds the audio of each question", () => {
  const audio = (...paths: string[]) => Object.keys(recogniseAudio(paths.map((path) => ({ webkitRelativePath: `ETS 2026/AUDIO/${path}`, name: path.split("/").at(-1) }) as File)));
  assert.deepEqual(audio("Test 1/01.mp3", "Test 1/32-34.mp3", "Test 10/98-100.mp3"), ["audio-1-1", "audio-1-32-34", "audio-10-98-100"]);
  assert.deepEqual(audio("Test 1/E26-T01-01.mp3", "Test 10/E26-T10-32-34.mp3"), ["audio-1-1", "audio-10-32-34"]);
  assert.deepEqual(audio("Test 1.mp3", "Test 1/full.mp3", "Test 1/._01.mp3", "Test 1/.DS_Store", "01.mp3", "Test 1/34-32.mp3", "Test 1/101.mp3"), []);
});

test("still finds files with other common names", () => {
  assert.deepEqual(found("ETS2026+Answers/READING.pdf", "ETS2026+Answers/ĐÁP ÁN ETS2026/READING ETS 2026.pdf", "ETS2026+Answers/EXPLAIN 2026/RC02- KEY.pdf", "ETS2026+Answers/EXPLAIN 2026/LC 7 (SCRIPT AND KEY )_.pdf"), {
    name: "ETS 2026", reading: "READING.pdf", "reading-answers": "READING ETS 2026.pdf", "explanation-2": "RC02- KEY.pdf", "script-7": "LC 7 (SCRIPT AND KEY )_.pdf",
  });
});

test("sends a file again when the connection breaks, but not when the server refuses it", async () => {
  let answers: { status: number; response?: { error: string } | null }[] = [];
  let sent = 0;
  class FakeRequest {
    status = 0;
    response: unknown = null;
    upload = {};
    onload = () => {};
    onerror = () => {};
    open() {}
    setRequestHeader() {}
    send() {
      Object.assign(this, answers[sent++]);
      setTimeout(this.status ? this.onload : this.onerror);
    }
  }
  const real = globalThis.XMLHttpRequest;
  globalThis.XMLHttpRequest = FakeRequest as unknown as typeof XMLHttpRequest;
  const send = async (...next: typeof answers) => {
    answers = next;
    sent = 0;
    await sendFile("/x", { name: "01.mp3" } as File, () => {}, 0);
  };
  try {
    await send({ status: 0 }, { status: 500 }, { status: 204 });
    assert.equal(sent, 3);
    await assert.rejects(send({ status: 400, response: { error: "This file is not an MP3." } }), /not an MP3/);
    assert.equal(sent, 1);
    await assert.rejects(send({ status: 0 }, { status: 0 }, { status: 0 }, { status: 0 }), /01\.mp3 was not copied \(no connection\)/);
  } finally {
    globalThis.XMLHttpRequest = real;
  }
});
