# WalkSafe

WalkSafe is a personal safety walk companion by Aryanmouli Cherupalli. Start a walk with a destination and ETA minutes, watch a live check in timer ring, keep trusted contacts close, tap check in or I am safe, see an overdue state demo, and get AI safety tips for your route and time.

WalkSafe is not an emergency service. If you are in danger, call your local emergency number right away.

## Features
- Start a walk with destination, ETA minutes and trusted contacts
- Concentric safety ring with live ETA countdown in the centre
- One tap check in and I am safe, plus an overdue state demo
- Trusted contacts with demo data clearly labelled DEMO
- AI safety tips via a Python serverless backend, with an on device demo tips engine labelled DEMO

## Live link
Live: to be added by the publish run.

## Figma
Figma: https://www.figma.com/design/T1McoCevBsXcjnanVeZUDh (WalkSafe — Daily App)

## Run it
```bash
npm install
npx expo start
```
Web: `npx expo export --platform web`. Android and iOS run from the same Expo codebase (Expo Go / preview build via eas.json).

## Tech stack
React Native, Expo, TypeScript, Python serverless backend (api/tips.py), Google Gemini (server side only), Firebase Auth and Firestore (placeholders until the publish run creates the project).

## License
MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See LICENSE.
