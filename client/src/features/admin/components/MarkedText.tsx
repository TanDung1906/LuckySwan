import { type ComponentProps, useEffect, useLayoutEffect, useRef } from "react";
import { findDifference } from "../difference";

/** A text box that shows the word that differs in bold. A text box cannot do that itself, so the same text lies on top of it. */
export function MarkedText({ value, problem = "", ...rest }: Omit<ComponentProps<"textarea">, "value"> & { value: string; problem?: string }) {
  const box = useRef<HTMLTextAreaElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const [start, end] = findDifference(value, problem) ?? [0, 0];

  const follow = () => {
    if (box.current && top.current) top.current.scrollTop = box.current.scrollTop;
  };
  useLayoutEffect(follow); // typing can move the text on top

  // A long text opens at the word that differs.
  useEffect(() => {
    // The lines move when the font arrives, so wait for it.
    document.fonts.ready.then(() => {
      const mark = top.current?.querySelector("mark");
      if (mark && box.current) box.current.scrollTop = mark.offsetTop - box.current.clientHeight / 3;
    });
  }, [problem]);

  return (
    <span className="marked-text">
      <textarea {...rest} ref={box} value={value} onScroll={follow} />
      <div ref={top} aria-hidden="true">
        {value.slice(0, start)}{end > 0 && <mark>{value.slice(start, end)}</mark>}{value.slice(end)}{"\n"}
      </div>
    </span>
  );
}
