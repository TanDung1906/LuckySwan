import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import { post } from "../../../shared/api";
import { Field } from "../../../shared/components/Field";
import { type BookFiles, bookFolder, nameOf, pathOf, recognise, recogniseAudio, type Role, sendFile } from "../book-files";
import { useData } from "../use-data";
import { useTimeLeft } from "../use-time-left";
import { Progress } from "./Progress";

const labels: [Role, string][] = [
  ["reading", "Reading book"],
  ["reading-answers", "Reading answers"],
  ["listening", "Listening book"],
  ["listening-answers", "Listening answers"],
  ["transcript", "Transcript"],
];

// Also in the README. book-files.test.ts checks that these names are found.
const fileNames = `ETS 2026/
  READING.pdf
  READING ANSWERS.pdf
  LISTENING.pdf
  LISTENING ANSWERS.pdf
  EXPLAIN/
    RC1.pdf, RC2.pdf ...   Reading explanations
    LC1.pdf, LC2.pdf ...   Listening scripts
  AUDIO/
    Test 1/
      01.mp3, 32-34.mp3    question numbers`;

const megabytes = (bytes: number) => (bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0);

/** Choose a certificate, then a whole folder. The admin checks the files once before they are sent. */
export function AddBook({ onAdded }: { onAdded: () => void }) {
  const { data: certificates } = useData<{ id: number; name: string; isReady: boolean }[]>("/api/certificates");
  const [certificateId, setCertificateId] = useState("");
  const [pdfs, setPdfs] = useState<File[]>();
  const [files, setFiles] = useState<BookFiles>({});
  const [name, setName] = useState("");
  const [progress, setProgress] = useState<string>();
  const left = useTimeLeft(progress ?? "");
  const [speed, setSpeed] = useState("");
  const [error, setError] = useState("");
  const [added, setAdded] = useState("");

  // Closing the page breaks off the copying, so the browser asks first.
  const copying = progress !== undefined;
  useEffect(() => {
    if (!copying) return;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [copying]);

  function handleFolder(event: ChangeEvent<HTMLInputElement>) {
    const found = [...(event.target.files ?? [])];
    event.target.value = ""; // so the same folder can be chosen again
    if (!found.length) return;
    const onlyPdfs = found.filter((file) => /\.pdf$/i.test(file.name));
    setError(onlyPdfs.length ? "" : "There is no PDF in this folder. Choose another one.");
    setPdfs(onlyPdfs.length ? onlyPdfs : undefined);
    setFiles({ ...recognise(onlyPdfs), ...recogniseAudio(found) });
    setName(nameOf(bookFolder(onlyPdfs).at(-1) ?? ""));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (progress) return;
    setError("");
    setAdded("");
    setProgress("Checking the files");
    try {
      const chosen = (Object.entries(files) as [Role, File | undefined][]).flatMap(([role, file]) => (file ? [[role, file] as const] : []));
      const sizes = Object.fromEntries(chosen.map(([role, file]) => [role, file.size]));
      const { status, data } = await post<{ id: number; needed: Role[]; error?: string }>("/api/admin/books", { certificateId: Number(certificateId), name, sizes });
      if (status !== 200 || !data) throw new Error(data?.error);

      const toSend = chosen.filter(([role]) => data.needed.includes(role));
      const total = toSend.reduce((sum, [, file]) => sum + file.size, 0);
      let sent = 0;
      const startedAt = Date.now();
      const show = (bytes: number) => {
        const seconds = (Date.now() - startedAt) / 1000;
        setProgress(`Copying the files, ${Math.floor((bytes / total) * 100)}%`);
        setSpeed(seconds > 0.5 ? `${megabytes(bytes)}/${megabytes(total)} MB, ${megabytes(bytes / seconds)} MB/s` : "");
      };
      for (const [role, file] of toSend) {
        await sendFile(`/api/admin/books/${data.id}/files/${role}`, file, (part) => show(sent + Math.min(part, file.size)));
        sent += file.size;
      }
      // When another paper is being read, this book waits in the list with a Continue button.
      const started = await post<{ error: string }>(`/api/admin/books/${data.id}/continue`, {});
      if (started.status !== 204 && started.status !== 409) throw new Error(started.data?.error);
      setPdfs(undefined);
      setAdded(started.status === 204 ? `${name} is copied. We are reading it now, see below.` : `${name} is copied. Another book is being read. When that is done, press Continue below.`);
    } catch (problem) {
      setError((problem as Error).message || "The files were not copied. Try again, it continues where it stopped.");
    }
    setProgress(undefined);
    setSpeed("");
    onAdded();
  }

  const forOneTest = (kind: string) =>
    (Object.entries(files) as [string, File | undefined][])
      .flatMap(([role, file]) => (file && role.startsWith(`${kind}-`) ? [[Number(role.split("-")[1]), file] as const] : []))
      .sort(([a], [b]) => a - b);
  const fileChoice = ([role, label]: [Role, string]) => (
    <label key={role}>
      {label}
      <select value={files[role] ? pdfs!.indexOf(files[role]) : ""} required={role.startsWith("reading")}
        onChange={(event) => setFiles({ ...files, [role]: event.target.value ? pdfs![Number(event.target.value)] : undefined })}>
        <option value="">Not in this folder</option>
        {pdfs!.map((file, index) => <option key={pathOf(file)} value={index}>{pathOf(file)}</option>)}
      </select>
    </label>
  );

  return (
    <section>
      <h2>Import a book</h2>
      <form className="add-book" onSubmit={handleSubmit}>
        <label>
          Certificate
          <select value={certificateId} required onChange={(event) => setCertificateId(event.target.value)}>
            <option value="">Choose a certificate</option>
            {certificates?.map(({ id, name, isReady }) => (
              <option key={id} value={id} disabled={!isReady}>{isReady ? name : `${name}, coming later`}</option>
            ))}
          </select>
        </label>
        {certificateId && (
          <details className="file-names">
            <summary>How to name the files</summary>
            <pre>{fileNames}</pre>
            <p className="soft">Only the two Reading files are needed. Other names can work too, you can check them before the import.</p>
          </details>
        )}
        {certificateId && (
          <label className={pdfs ? "button" : "button main"}>
            {pdfs ? "Choose another folder" : "Choose a folder"}
            <input type="file" className="hidden" webkitdirectory="" disabled={Boolean(progress)} onChange={handleFolder} />
          </label>
        )}
        {pdfs && (
          <>
            <p>We found these files. Check them, then import.</p>
            <Field label="Name" value={name} maxLength={100} required onChange={(event) => setName(event.target.value)} />
            {labels.slice(0, 2).map(fileChoice)}
            <FilesPerTest title="Reading explanations" files={forOneTest("explanation")} />
            {labels.slice(2).filter(([role]) => role !== "transcript" || files[role]).map(fileChoice)}
            <FilesPerTest title="Listening scripts" files={forOneTest("script")} />
            <FilesPerTest title="Listening audio" files={forOneTest("audio")} />
            <p className="soft">Listening needs its book, its answers and one script for each test. You can add missing files later: import the folder again with the same name.</p>
            {progress ? <Progress text={progress} left={left} detail={speed} /> : <button className="main">Import this book</button>}
            {progress && <p className="soft">Keep this page open until the files are copied.</p>}
          </>
        )}
        <p className="success" role="status">{added}</p>
        <p className="error" role="alert">{error}</p>
      </form>
    </section>
  );
}

function FilesPerTest({ title, files }: { title: string; files: (readonly [number, File])[] }) {
  return (
    <div className="found">
      <strong>{title}</strong>
      {files.length ? (
        <>
          <p className="success">{files.length} {files.length === 1 ? "file" : "files"} found</p>
          <ul>
            {[...new Set(files.map(([test]) => test))].map((test) => {
              const ofTest = files.filter((one) => one[0] === test);
              return <li key={test}>Test {test}: {ofTest.length === 1 ? pathOf(ofTest[0][1]) : `${ofTest.length} files`}</li>;
            })}
          </ul>
        </>
      ) : (
        <p className="soft">Not in this folder. You can import without them.</p>
      )}
    </div>
  );
}
