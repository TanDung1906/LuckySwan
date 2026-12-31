import { splitDifference } from "../difference";

/** What is wrong with a question. Two readings look like the printed paper, with a red pen under the word that differs. */
export function Problem({ text }: { text: string }) {
  const found = splitDifference(text);
  if (!found) return <span className="problem"><strong>{text}</strong></span>;
  const what = /^Two readings of (.+) differ$/.exec(found.title)?.[1];
  const labels = what ? ["Saved now", "Second reading"] : ["The book", "The script"];
  return (
    <span className="problem">
      <strong>{what ? `We read ${what} in two ways. Which one is on the scan?` : `${found.title}.`}</strong>
      {[found.first, found.second].map((words, index) => (
        <span key={index} className="reading">
          <span>{labels[index]}</span>
          <q>{words.slice(0, found.at).join(" ")} {words[found.at] && <mark>{words[found.at]}</mark>} {words.slice(found.at + 1).join(" ")}</q>
        </span>
      ))}
    </span>
  );
}
