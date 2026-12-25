# Build progress

Read this first when picking the work back up. Tick items only when the file is written and checked.

## Decisions
- Expo SDK 58, Expo Router, TypeScript. No backend: lessons ship in the app, progress is stored on the phone.
- One idea per screen, big "Continue" button, nothing locked. Respects system font scaling plus an in-app text size.
- Examples only use Claude (Anthropic), ChatGPT (OpenAI) and Gemini (Google). The exception is `workplace-ai`, which covers Microsoft Copilot because many employers provide it. No company logos.
- Lessons are data (`src/content`), so text can change without touching UI.
- Text uses the phone's own font. No decorative fonts: they made the app look AI-made.
- Copy should sound like a person wrote it: no em dashes, no "X, not Y" or "No X, no Y" slogans, no clipped one-liners, and use contractions.
- Illustrations are SVG code (`src/components/Koala.tsx` and `Art.tsx`), so they scale and need no image files.
- Lessons are grouped into modules by topic, with names that say what's inside. The Find screen lists every lesson by module and searches the full text of each lesson plus its glossary words, with title matches first (`src/content/search.ts`).
- Order matters for beginners: a lesson shouldn’t rely on one that comes later. Everyday features come before work, and technical modules come last. Coding comes before hooks, because the hook lessons assume a coding tool.
- `features` has one lesson per assistant that says what each feature is for, whether it’s free, and which lesson teaches it. It comes right after More AI features so beginners reach it before the technical modules, and it explains each later topic in a sentence. It has no final quiz questions, because plans and names change too often.
- Work lessons are organized by kind of task (customers, documents, decisions), so they fit most jobs. `ideas-by-job` is the one lesson with examples by type of work.
- Koalas are for the home, module, welcome and end-of-lesson screens. Teaching steps use a picture of the idea itself (`art` on a `read`, `list` or `try` step). Every lesson has at least one, and a test checks it. A picture shrinks when the words need the room, but it always shows.
- On the home screen, a finished module shrinks to a slim row with the koala's face. It happens by itself, so there's nothing to set or save. The row stays in course order and still opens the module.
- Lists for reading are flat with leaf marks. Only quiz answers look pressable: a tinted screen, a "Your turn" tag, raised boxes with circles, then "Check answer".

- Saved place and quiz answers are keyed by the step's heading, so steps can be added or moved. Rewording a heading only sends a reader part-way through that lesson back to its start.
- The final quiz (`src/content/finalQuiz.ts`) is optional and never counts toward finished lessons. Each run draws 20 of 80 questions: 3 that ask what a term means and 17 weighted toward the everyday modules. It skips the last run's questions. 16 right (four in five) passes. Lessons and the quiz share one frame, `src/components/Player.tsx`. A pass can't be lost by retaking it.
- Passing lights up the home tree and opens `dress-up`, where the reader picks the koala's color and hat (`src/theme/koalaLooks.ts`). The look shows on every koala except the ones in lesson pictures.
- Prompts with [brackets] show a form (`src/content/blanks.ts`), and the copied prompt has the answers in it. Empty blanks keep their brackets. `[paste…]` never becomes a field, because long text is easier to paste into the assistant. What people type isn't saved.
- The quick review (`src/content/review.ts`) is one slim row on the home screen, under the next lesson, and only shows when it has questions to ask. It uses the final quiz's questions, three a day at most, from lessons finished at least a day ago. A missed question comes back after a day, even if that makes the review shorter than three. A right one comes back after two weeks. There are no streaks or reminders.
- Read aloud uses the phone's own voice (`expo-speech`), one step at a time. It never starts by itself, and stops when the step changes or the reader leaves. Starting again on the same step picks up from the paragraph or list item it was stopped in.
- If saved progress can't be read, the app never writes over it. Unreadable data is copied to `koalafied-ai.v1.unreadable` first.
- Progress is not backed up to iCloud or Google Drive, to match "Saved on this device only" in Settings. A new phone starts fresh.

## Checklist
- [x] Design system (`src/theme`)
- [x] Lesson format (`src/content/types.ts`)
- [x] Modules: 1 basics, 2 asking, 3 safety, 4 everyday, 5 further (more AI features), 6 features (what’s in each assistant), 7 work, 8 tasks (common job tasks), 9 spreadsheets, 10 skills (ends with the AI routine), 11 agents (tools, connecting apps, then agents), 12 coding (starts with small apps), 13 connect (MCP and hooks)
- [x] Prompt library, glossary
- [x] Koala illustrations, app icon, splash
- [x] Screens: welcome, learn, find, module, lesson, prompts, words (shown as Glossary), settings, quiz, review, dress-up
- [x] Typecheck, lint, tests (`src/__tests__`, including the lesson checks), screenshots

## Not done yet
- Run on a real iPhone and Android phone (only checked in a browser so far, plus both native bundles build).
- On those phones, check that the keyboard doesn't cover the prompt fields, and listen to read aloud. iPhones play no speech in silent mode.
- Screen reader pass with VoiceOver and TalkBack.
- App store setup: privacy policy and store screenshots. The Expo project and both app identifiers are set.
- Re-check product steps every few months, starting with the `features` module, then update `FACTS_CHECKED` in `src/content/types.ts`. Copilot's names and account types (`workplace-ai`) change often too.
