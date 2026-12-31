import { type PointerEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

type Test = { id: number; number: number; section: string; state: string; place: number | null };
type Props = { books: { name: string; tests: Test[] }[]; send: (path: string, done: string, body?: unknown) => Promise<void> };

/** The tests that wait, first one on top. Drag one to change the order. The test that is being made is locked. */
export function Line({ books, send }: Props) {
  const [order, setOrder] = useState<number[]>(); // while dragging, and until the server has the new order
  const [dragged, setDragged] = useState<number>();
  const box = useRef<HTMLDetailsElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const tops = useRef(new Map<string, number>()); // where every row was
  const { hash, key } = useLocation();
  useLayoutEffect(() => { // rows that changed places bounce to the new place
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const row of list.current?.querySelectorAll("li") ?? []) {
      const top = row.offsetTop - list.current!.offsetTop;
      const before = tops.current.get(row.dataset.id!) ?? top;
      tops.current.set(row.dataset.id!, top);
      if (before !== top && !isCalm) row.animate({ translate: [`0 ${before - top}px`, "0 0"] }, { duration: 380, easing: "cubic-bezier(.3, 1.7, .5, 1)" });
    }
  });
  useEffect(() => { // the link next to the progress bar leads here
    if (hash !== "#line" || !box.current) return;
    box.current.open = true;
    box.current.scrollIntoView({ block: "center" });
  }, [hash, key]);
  useEffect(() => { // it lies over the page, so a click next to it closes it
    const close = (event: Event) => {
      if (box.current && !box.current.contains(event.target as Node)) box.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const tests = books.flatMap((book) => book.tests.map((test) => ({ ...test, name: `${books.length > 1 ? `${book.name} ` : ""}Test ${test.number} ${test.section[0].toUpperCase()}${test.section.slice(1)}` })));
  const working = tests.find((test) => test.state === "working");
  const placeOf = (test: Test) => (order?.includes(test.id) ? order.indexOf(test.id) : 1000 + test.place!);
  const waiting = tests.filter((test) => test.place).sort((a, b) => placeOf(a) - placeOf(b));
  if (!waiting.length) return null;

  const ids = waiting.map((test) => test.id);
  function move(id: number, to: number) {
    const next = ids.filter((other) => other !== id);
    next.splice(to, 0, id);
    return next;
  }
  async function save(next: number[]) {
    setOrder(next);
    await send("line", "The new order is saved.", { ids: next });
    setOrder((now) => (now === next ? undefined : now)); // the admin can already be dragging again
  }

  function handleDown(event: PointerEvent<HTMLOListElement>) {
    const target = event.target as Element;
    const row = target.closest("li");
    if (!row || event.button !== 0 || target.closest(".take-out")) return;
    event.currentTarget.setPointerCapture(event.pointerId); // on the list, because the rows change places
    setDragged(Number(row.dataset.id));
  }
  function handleMove(event: PointerEvent<HTMLOListElement>) {
    if (!dragged) return;
    const y = event.clientY - event.currentTarget.getBoundingClientRect().top + event.currentTarget.offsetTop;
    const under = [...event.currentTarget.querySelectorAll("li")].findIndex((row) => y < row.offsetTop + row.offsetHeight); // offsets, because a row that still bounces is not at its place yet
    const to = under < 0 ? ids.length - 1 : under;
    if (ids[to] !== dragged) setOrder(move(dragged, to));
  }
  function handleUp() {
    if (dragged && order) save(ids);
    setDragged(undefined);
  }
  function handleCancel() {
    setDragged(undefined);
    setOrder(undefined);
  }

  return (
    <details ref={box} className="line-box" onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }}>
      <summary>{waiting.length} {waiting.length === 1 ? "test" : "tests"} in line</summary>
      <div className="line-list">
        {working && <p className="locked"><strong>Now</strong><span>{working.name}</span><span className="soft">Cannot move</span></p>}
        <ol ref={list} className={dragged ? "in-line dragging" : "in-line"} onPointerDown={handleDown} onPointerMove={handleMove} onPointerUp={handleUp} onPointerCancel={handleCancel}>
          {waiting.map(({ id, name }, index) => (
            <li key={id} data-id={id} className={id === dragged ? "dragged" : undefined}>
              <button type="button" className="grip" aria-label={`Move ${name}, number ${index + 1} in line. Use the up and down arrow keys.`} onKeyDown={(event) => {
                const to = index + ({ ArrowUp: -1, ArrowDown: 1 }[event.key] ?? 0);
                if (to === index) return;
                event.preventDefault();
                if (ids[to]) save(move(id, to));
              }}>
                <svg viewBox="0 0 12 20" aria-hidden="true">{[4, 10, 16].map((y) => <g key={y}><circle cx="3" cy={y} r="1.6" /><circle cx="9" cy={y} r="1.6" /></g>)}</svg>
              </button>
              <strong>{index + 1}</strong>
              <span>{name}</span>
              <button type="button" className="take-out" aria-label={`Take out ${name}`} onClick={() => send(`tests/${id}/leave-line`, `${name} is out of the line.`)}>Take out</button>
            </li>
          ))}
        </ol>
        <p className="soft">Drag a test to change the order.</p>
      </div>
    </details>
  );
}
