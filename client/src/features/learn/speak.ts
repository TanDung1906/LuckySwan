import type { Accent } from "../../shared/user";

// For what has no recorded sound yet: clear women's voices of Edge, Chrome, Windows and Apple, the best ones first.
const favourites: Record<Accent, string[]> = {
  us: ["Aria", "Jenny", "Google US English", "Samantha", "Zira"],
  uk: ["Sonia", "Libby", "Google UK English Female", "Kate", "Serena", "Hazel"],
};
export const canSpeak = "speechSynthesis" in window;
if (canSpeak) speechSynthesis.getVoices(); // some browsers load the list only when asked

let playing: HTMLAudioElement | undefined;

/** Plays the recorded sound. Without one, the device reads the text. */
export function speak(text: string, accent: Accent, sound?: string, speed = 1) {
  playing?.pause();
  if (canSpeak) speechSynthesis.cancel();
  if (!sound) return read(text, accent, speed);
  const player = new Audio(`${sound}/${accent}`);
  player.playbackRate = speed;
  playing = player;
  // A second click stops this one, and that is not a missing sound.
  player.play().catch(() => playing === player && player.error && read(text, accent, speed));
}

function read(text: string, accent: Accent, speed: number) {
  if (!canSpeak) return;
  const lang = accent === "us" ? "en-US" : "en-GB";
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.replace("_", "-") === lang);
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang;
  speech.voice = favourites[accent].flatMap((name) => voices.find((voice) => voice.name.includes(name)) ?? [])[0] ?? voices[0] ?? null;
  speech.rate = 0.9 * speed;
  speechSynthesis.speak(speech);
}
