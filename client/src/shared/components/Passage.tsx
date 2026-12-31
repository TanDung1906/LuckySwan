import { type Block, readBlocks, readPieces } from "../passage";
import "./passage.css";

/** A reading text, or what the speakers said. */
export function Passage({ content }: { content: string }) {
  const documents: Block[][] = [[]];
  for (const block of readBlocks(content)) block.type === "break" ? documents.push([]) : documents.at(-1)!.push(block);
  return (
    <>
      {documents.filter((blocks) => blocks.length).map((blocks, index) => (
        <div className="document" key={index}>
          {blocks.map((block, at) => block.type === "table"
            ? (
              <div className="document-table" key={at}>
                <table>
                  {block.head && <thead><tr>{block.head.map((cell, column) => <th key={column}><Marked text={cell} /></th>)}</tr></thead>}
                  <tbody>{block.rows.map((row, line) => <tr key={line}>{row.map((cell, column) => <td key={column}><Marked text={cell} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            )
            : block.type === "text" && <p key={at}><Marked text={block.text} /></p>)}
        </div>
      ))}
    </>
  );
}

export const Marked = ({ text }: { text: string }) =>
  readPieces(text).map((piece, index) =>
    piece.type === "bold" ? <strong key={index}>{piece.text}</strong>
    : piece.type === "italic" ? <em key={index}>{piece.text}</em>
    : piece.type === "gap" ? <span className="gap" key={index}>{piece.text}</span>
    : piece.text);
