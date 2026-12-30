/** What is going on, with a bar when the text ends with a percentage. */
export function Progress({ text }: { text: string }) {
  const percent = /(\d+)%$/.exec(text)?.[1];
  return (
    <div className="progress">
      <p>{text}</p>
      <progress max={100} value={percent && Number(percent)} aria-label={text} />
    </div>
  );
}
