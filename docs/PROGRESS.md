# Build progress

Read this first when picking the work back up. Tick items only when the file is written and checked.

## Decisions
- Expo SDK 58, Expo Router, TypeScript. No backend: lessons ship in the app, progress is stored on the phone.
- One idea per screen, big "Continue" button, nothing locked. Respects system font scaling plus an in-app text size.
- Examples only use Claude (Anthropic), ChatGPT (OpenAI) and Gemini (Google). No company logos.
- Lessons are data (`src/content`), so text can change without touching UI.
- Text uses the phone's own font. No decorative fonts: they made the app look AI-made.
- Copy should sound like a person wrote it: no em dashes, no "X, not Y" or "No X, no Y" slogans, no clipped one-liners, and use contractions.
- Illustrations are SVG code (`src/components/Koala.tsx` and `Art.tsx`), so they scale and need no image files.
- Lessons are grouped into modules by topic, with names that say what's inside. The Find screen lists every lesson by module and searches the full text of each lesson plus its glossary words, with title matches first (`src/content/search.ts`).
- Work lessons are organized by kind of task (customers, documents, decisions), so they fit most jobs. `ideas-by-job` is the one lesson with examples by type of work.
- Koalas are for the home, module, welcome and end-of-lesson screens. Teaching steps use a picture of the idea itself (`art` on a `read` step), only where one helps. It is left out when the words need the room.
- Lists for reading are flat with leaf marks. Only quiz answers look pressable: a tinted screen, a "Your turn" tag, raised boxes with circles, then "Check answer".

- Saved place and quiz answers are keyed by the step's heading, so steps can be added or moved. Rewording a heading only sends a reader part-way through that lesson back to its start.
- If saved progress can't be read, the app never writes over it. Unreadable data is copied to `koala-bot.v1.unreadable` first.
- Progress is not backed up to iCloud or Google Drive, to match "Saved on this device only" in Settings. A new phone starts fresh.

## Checklist
- [x] Design system (`src/theme`)
- [x] Lesson format (`src/content/types.ts`)
- [x] Modules: 1 basics, 2 asking, 3 safety, 4 everyday, 5 work, 6 tasks (common job tasks), 7 spreadsheets, 8 skills, 9 agents (starts with tools), 10 coding, 11 connect (MCP and hooks), 12 further
- [x] Prompt library, glossary
- [x] Koala illustrations, app icon, splash
- [x] Screens: welcome, learn, find, module, lesson, prompts, words, settings
- [x] Typecheck, lint, tests (`src/__tests__`, including the lesson checks), screenshots

## Not done yet
- Run on a real iPhone and Android phone (only checked in a browser so far, plus both native bundles build).
- Screen reader pass with VoiceOver and TalkBack.
- App store setup: bundle identifiers, EAS account, privacy policy, store screenshots.
- Re-check product steps every few months, then update `FACTS_CHECKED` in `src/content/types.ts`.
