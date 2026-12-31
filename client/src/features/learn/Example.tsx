/** A sentence with a button to hear it. **...** marks the words to look at. */
export function Example({ text }: { text: string }) {
  // shortcut: the voice of the browser, use recorded sound once lessons have their own
  function speak() {
    speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text.replaceAll("**", ""));
    speech.lang = "en-US";
    speech.rate = 0.9;
    speechSynthesis.speak(speech);
  }
  return (
    <p className="example" lang="en">
      {"speechSynthesis" in window && <button type="button" aria-label="Listen" onClick={speak}><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1v12l10-6z" /></svg></button>}
      <span>{text.split("**").map((piece, index) => (index % 2 ? <mark key={index}>{piece}</mark> : piece))}</span>
    </p>
  );
}
