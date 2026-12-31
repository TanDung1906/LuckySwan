import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import { post } from "../../../shared/api";
import { notify } from "../../../shared/notify";

/** top, left, bottom, right on the scanned page, from 0 to 1000 */
export type Box = [number, number, number, number];
type Frame = { scan: number; box: Box };

const between = (value: number, low: number, high: number) => Math.min(Math.max(Math.round(value), low), high);

/** The scanned pages with a frame. Drag on a page to draw it again, or use the arrow keys. */
export function PictureFrame({ id, scans, start, onSaved, onClose }: { id: number; scans: number; start?: Frame; onSaved: (frame: Frame) => void; onClose: () => void }) {
  const [frame, setFrame] = useState<Frame>(start ?? { scan: 0, box: [100, 100, 400, 500] });
  const [problem, setProblem] = useState("");
  const [saving, setSaving] = useState(false);
  const from = useRef<{ x: number; y: number }>(undefined);

  const pointOf = ({ currentTarget, clientX, clientY }: PointerEvent) => {
    const page = currentTarget.getBoundingClientRect();
    return { x: between(((clientX - page.left) / page.width) * 1000, 0, 1000), y: between(((clientY - page.top) / page.height) * 1000, 0, 1000) };
  };
  function handleMove(event: PointerEvent, scan: number) {
    if (!from.current) return;
    const { x, y } = pointOf(event);
    const { x: x0, y: y0 } = from.current;
    setFrame({ scan, box: [Math.min(y, y0), Math.min(x, x0), Math.max(y, y0), Math.max(x, x0)] });
  }
  function handleKey(event: KeyboardEvent) {
    const [down, right] = { ArrowUp: [-5, 0], ArrowDown: [5, 0], ArrowLeft: [0, -5], ArrowRight: [0, 5] }[event.key] ?? [0, 0];
    if (!down && !right) return;
    event.preventDefault();
    const [top, left, bottom, end] = frame.box;
    // With Shift only the right and bottom edges move.
    const y = event.shiftKey ? 0 : between(down, -top, 1000 - bottom);
    const x = event.shiftKey ? 0 : between(right, -left, 1000 - end);
    setFrame({ ...frame, box: event.shiftKey ? [top, left, between(bottom + down, top + 30, 1000), between(end + right, left + 30, 1000)] : [top + y, left + x, bottom + y, end + x] });
  }
  async function save() {
    setSaving(true);
    const { status, data } = await post<{ error: string }>(`/api/admin/questions/${id}/picture`, frame);
    setSaving(false);
    if (status === 204) {
      notify("The picture is saved.");
      onSaved(frame);
    } else setProblem(data?.error ?? "We could not save. Try again in a moment.");
  }

  const [top, left, bottom, right] = frame.box;
  return (
    <>
      <div className="frame-bar">
        <p>Drag on the page to draw a frame around the picture.</p>
        <p className="error" role="alert">{problem}</p>
        <div className="row-line">
          <button className="main" type="button" disabled={saving} onClick={save}>Use this frame</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </div>
      {Array.from({ length: scans }, (_, scan) => (
        <div key={scan} className="frame-page"
          onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); from.current = pointOf(event); }}
          onPointerMove={(event) => handleMove(event, scan)}
          onPointerUp={() => { from.current = undefined; }}
          onPointerCancel={() => { from.current = undefined; }}>
          <img src={`/api/admin/questions/${id}/scans/${scan}`} alt={`Scanned page ${scan + 1}`} draggable={false} />
          {frame.scan === scan && (
            <div className="frame" tabIndex={0} role="application" aria-label="Picture frame. Arrow keys move it, Shift and arrow keys change its size." onKeyDown={handleKey}
              style={{ top: `${top / 10}%`, left: `${left / 10}%`, height: `${(bottom - top) / 10}%`, width: `${(right - left) / 10}%` }} />
          )}
        </div>
      ))}
    </>
  );
}
