# LearnBridge

AI education platform helping Vietnamese students (many from rural/highland provinces)
discover scholarships, specialized-school admissions, exchange programs, and study-abroad
opportunities — paired with social proof from real alumni, mentors, and peers.

Built with Expo (React Native + TypeScript), implementing the design handoff prototype
(`LearnBridge.dc.html`) as a native-feeling mobile app.

## Stack

- Expo SDK 57 / React Native / TypeScript
- React Navigation (native-stack + bottom-tabs)
- react-native-svg for illustrations (Owl mascot, logo, network graph, wave dividers)
- expo-linear-gradient for header gradients
- `@expo-google-fonts/baloo-2` + `@expo-google-fonts/be-vietnam-pro` for the type system

## Structure

- `src/screens` — the 9 screens (Welcome, Onboarding, Home, Deadlines, Network Map,
  Mentor, Opportunity Detail, AI Chat, Person Profile)
- `src/navigation` — root stack + main bottom-tab navigator
- `src/context/AppContext.tsx` — app state (profile, onboarding, roadmap, chat, mentee
  outreach, mentor form)
- `src/data` — provinces, opportunities, network people (ported from the design handoff)
- `src/components` — shared UI (gradient headers, chips, cards, owl mascot SVG, logo SVG)
- `src/theme` — color tokens and typography scale from the design handoff

## Running

```
npm install
npm run web     # or: npm run ios / npm run android
```

## Notes on the AI Chat ("Owl")

The design spec calls for the chat to be backed by a real LLM call proxied through a
backend (not called client-side). This project doesn't include a backend, so
`AppContext.sendChat` currently simulates Owl's replies locally with a small set of
warm, on-brand canned responses. Swap `sendChat` for a real backend call when a
server is available.
