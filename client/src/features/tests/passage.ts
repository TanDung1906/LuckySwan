export type Block = { type: "text"; text: string } | { type: "table"; head: string[] | null; rows: string[][] } | { type: "break" };
export type Piece = { type: "text" | "bold" | "italic" | "gap"; text: string };

const isRule = (line: string | undefined) => line !== undefined && line.includes("|") && /^[\s|:-]*-[\s|:-]*$/.test(line);
const cellsOf = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

/** Turns the saved text of a passage into paragraphs, tables, and breaks between two documents. */
export function readBlocks(content: string): Block[] {
  const lines = content.replaceAll("\r", "").split("\n");
  const blocks: Block[] = [];
  let text: string[] = [];
  const endText = () => {
    const joined = text.join("\n").replace(/^\n+|\s+$/g, "");
    if (joined) blocks.push({ type: "text", text: joined });
    text = [];
  };
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*-{3,}\s*$/.test(lines[i])) {
      endText();
      blocks.push({ type: "break" });
    } else if (/^\s*\|/.test(lines[i]) || (lines[i].includes("|") && isRule(lines[i + 1]))) {
      endText();
      const table: string[] = [];
      while (lines[i]?.includes("|")) table.push(lines[i++]);
      i--;
      const hasHead = isRule(table[1]);
      const rows = table.filter((line) => !isRule(line)).map(cellsOf);
      const head = hasHead && rows.length > 1 ? rows.shift()! : null;
      blocks.push({ type: "table", head, rows });
    } else text.push(lines[i].replace(/^(\s*)\* /, "$1• "));
  }
  endText();
  return blocks;
}

/** Finds bold and italic words, and the numbered gaps of Part 6. A lonely star stays, it belongs to a footnote. */
export function readPieces(text: string): Piece[] {
  const pieces: Piece[] = [];
  const marks = /\*{2,3}([^*\n]+)\*{2,3}|(?<![^\s|(])\*(?!\s)([^*\n]+)(?<!\s)\*(?!\w)|_{3,}\s*\((\d+)\)/g;
  let end = 0;
  for (const mark of text.replaceAll("<br>", "\n").matchAll(marks)) {
    if (mark.index > end) pieces.push({ type: "text", text: mark.input.slice(end, mark.index) });
    pieces.push(mark[1] ? { type: "bold", text: mark[1] } : mark[2] ? { type: "italic", text: mark[2] } : { type: "gap", text: mark[3] });
    end = mark.index + mark[0].length;
  }
  const rest = text.replaceAll("<br>", "\n").slice(end);
  if (rest) pieces.push({ type: "text", text: rest });
  return pieces;
}
