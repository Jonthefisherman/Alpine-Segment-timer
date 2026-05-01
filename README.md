# Alpin Tidtaker — Starter scaffold

This repository contains a starter scaffold for the Alpin Tidtaker app (React Native + Expo + TypeScript).

What I generated:
- Basic project manifest (`package.json`, `tsconfig.json`)
- `App.tsx` and four screens under `app/screens`
- Core types under `app/types`
- `distanceService` with Haversine and `isInsideZone`
- `TIMING_CONFIG` constants
- `useLocationTracking` hook (uses `expo-location`)
- `formatLapTime` utility

How to get running (local machine must have Node.js and Expo CLI):

1. Create the Expo app (if you haven't already) or use the existing scaffold:

```bash
# from Downloads or wherever you want the project
npx create-expo-app alpin-tidtaker -t expo-template-blank-typescript
cd alpin-tidtaker
```

2. Install dependencies shown in `package.json` (or run the example below):

```bash
npm install
npx expo install expo-location react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/native-stack @react-native-async-storage/async-storage
```

3. Start Metro:

```bash
npm run start
```

4. Open on device/emulator with the Expo Dev Tools.

Notes:
- The scaffolding files are ready for you to iterate on. The location hook assumes `expo-location` is installed.
- I didn't add native build files here. Running the app requires installing dependencies as shown above.

Next steps I can do for you if you want:
- Add React Navigation wiring and stack navigator
- Implement `timingService` (pure logic) and `LapTimeList` component
- Add AsyncStorage-based `storageService`
- Add tests for `distanceService` and `formatLapTime`

Tell me which feature to implement next and I'll continue.
