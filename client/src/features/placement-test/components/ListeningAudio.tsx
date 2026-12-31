import { useEffect, useRef, useState } from "react";
import { clock } from "../../../shared/clock";

type Props = { secondsIn: number; onEnd: () => void };

/** Plays the sound once. After a refresh it goes on where the test is now, as in the exam room. */
export function ListeningAudio({ secondsIn, onEnd }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const [start] = useState(() => Date.now() - secondsIn * 1000);
  const [state, setState] = useState<"loading" | "playing" | "stopped" | "broken">("loading");
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const ended = useRef(false);

  function end() {
    if (ended.current) return;
    ended.current = true;
    onEnd();
  }

  async function play() {
    const player = audio.current;
    if (!player || ended.current) return;
    const now = (Date.now() - start) / 1000;
    if (now >= player.duration) return end();
    if (now > 5) player.currentTime = now; // a slow start must not cut the first words
    try {
      await player.play();
    } catch {
      setState("stopped"); // after a refresh, browsers wait for a click before they play sound
    }
  }

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  return (
    <div className="test-audio">
      <audio
        ref={audio}
        src="/api/placement-test/files/audio.mp3"
        preload="auto"
        onLoadedMetadata={(event) => {
          setLength(event.currentTarget.duration);
          play();
        }}
        onPlaying={() => setState("playing")}
        onPause={(event) => !event.currentTarget.ended && setState("stopped")}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onEnded={end}
        onError={() => setState("broken")}
      />
      {state === "loading" && <p role="status">Loading the sound...</p>}
      {state === "playing" && <p className="test-clock">{clock(time)} <span>of {clock(length)}</span></p>}
      {state === "stopped" && <button type="button" className="main" onClick={play}>Continue listening</button>}
      {state === "broken" && (
        <>
          <p className="error" role="alert">The sound stopped working. Refresh the page to try again, or go on without it.</p>
          <button type="button" onClick={end}>Go to Reading</button>
        </>
      )}
      <label>
        Volume
        <input type="range" min="0" max="1" step="0.05" defaultValue="1" onChange={(event) => { if (audio.current) audio.current.volume = Number(event.target.value); }} />
      </label>
    </div>
  );
}
