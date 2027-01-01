import type { Text } from "./language";

/** The best of the last tests chooses a level, the learner can take another. */
export const levels: { name: Text; score: Text; about: Text }[] = [
  { name: "Beginner", score: "up to 300", about: "Go to the next level when every lesson has a flower." },
  { name: "Elementary", score: "300 to 500", about: "Go to the next level when a full test gives you 500." },
  { name: "Intermediate", score: "500 to 700", about: "Go to the next level when a full test gives you 700." },
  { name: "Advanced", score: "700 to 850+", about: "You want the last points: traps, long texts, and what is not said directly." },
];

/** The way to the exam, from design/lo-trinh-toeic.md. A stage without lessons can send the learner to another page. */
export const stages: { name: Text; about: Text; link?: { to: string; text: Text } }[] = [
  { name: "Basics", about: "Know this already?" },
  { name: "First test", about: "Take a short test first. Then you know where you stand.", link: { to: "/tests/level", text: "Tests" } },
  { name: "Find the gaps", about: "See why each answer was wrong, and what to learn first. We are still making this." },
  { name: "Grammar", about: "Move on when every lesson here has a flower." },
  { name: "Sounds", about: "Move on when you can read a new word from its sound signs." },
  { name: "Listening and words", about: "Move on when you understand your first test without the text." },
  { name: "Part by part", about: "Learn how each part works, then practice it." },
  { name: "Full tests", about: "Learn from each wrong answer before the next test.", link: { to: "/tests", text: "Tests" } },
  { name: "Mock exam", about: "Take a full exam in one sitting, like the real day.", link: { to: "/tests", text: "Tests" } },
  { name: "Fix and test again", about: "Practice your weak parts. Move on when your score stays at your goal.", link: { to: "/tests", text: "Tests" } },
  { name: "Exam day", about: "Learn nothing new now. Look at your old mistakes, and sleep well." },
];

/** The stages in three parts, from and to count from 0. */
export const parts: { name: Text; from: number; to: number }[] = [
  { name: "Start", from: 0, to: 2 },
  { name: "Build skills", from: 3, to: 6 },
  { name: "Get exam-ready", from: 7, to: 10 },
];
