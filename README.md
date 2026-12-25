# Koalafied AI

A mobile app that teaches everyday people how to use AI, in plain English. It has 77 short lessons in 13 modules, from "what is AI?" to everyday job tasks, coding tools like Claude Code and Codex, building your own Skills, running several agents and connecting apps with MCP, with examples from Claude (Anthropic), ChatGPT (OpenAI) and Gemini (Google).

Built with React Native, Expo and TypeScript for iOS and Android.

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer.

```sh
npm install
npm start
```

Then scan the QR code with the Expo Go app on your phone, or press `w` to open it in a browser. On an iPhone, sign in to the same Expo account on both (`npx expo login`). If the App Store version of Expo Go doesn't support this project's SDK, see [Expo's guide](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).

## Check it

```sh
npm run typecheck
npm run lint
npm test
npm run check:content   # just the lesson checks: broken links, bad quiz answers, repeated text
```

## Where things are

| Folder | What's in it |
| --- | --- |
| `src/content` | All lessons, prompts and glossary words. Edit these to change what the app teaches. |
| `src/app` | Screens (Expo Router). |
| `src/components` | Shared UI, the koalas (`Koala.tsx`) and the lesson pictures (`Art.tsx`). |
| `src/state` | Settings and progress, saved on the device. |
| `src/theme` | Colors, fonts and spacing. |
| `docs/PROGRESS.md` | What's done and what's next. |

## Keeping lessons current

AI products change often. Steps that name buttons or plans are in `how` steps inside `src/content/modules`. After checking them against each company's help pages, update `FACTS_CHECKED` in `src/content/types.ts`.

Koalafied AI is independent and is not endorsed by Anthropic, Google or OpenAI.
