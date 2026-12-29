# TutorHub

TutorHub is a campus peer-tutoring app built with Expo and React Native.

## Features

- Search sessions by subject or tutor and filter by category.
- Sign up, sign in, restore the session, and sign out with Supabase Auth.
- Book or cancel sessions, view booking badges, and see only your own rows through RLS.
- Check in within 200 meters, schedule/cancel a local reminder, and choose a profile photo.
- Detect schedule conflicts before booking.
- Persist filters and the profile photo with Zustand and AsyncStorage.

## Architecture

- `App.tsx` contains providers and the root navigator only.
- React Navigation 7 provides the auth stack, tabs, details stack, and modal booking route.
- Zustand owns filter/profile UI state. TanStack Query owns server state.
- AuthContext owns the Supabase session. Screens call hooks; hooks call service files.
- `src/utils` contains pure `filterSessions`, `hasConflict`, and `distanceM` functions.

## Run

```bash
npm install
cp .env.example .env
# add your Supabase URL and public anon key
npx expo start
```

Do not commit `.env` or a Supabase service-role key.

## Test

```bash
npm test
npx tsc --noEmit
```

## Backend

Run `supabase/schema.sql` in your Supabase SQL editor. It creates the sessions/bookings tables,
starter data, and four policies that restrict bookings to `auth.uid()`.

## Debugging story

**Reproduce:** the first screen test returned a promise because React Native Testing Library v14
uses async rendering. **Locate:** the test queried `screen` before awaiting `render`.
**Explain:** the test renderer was not mounted yet. **Fix:** await `render` before querying.

## Build

```bash
npx eas-cli@latest build --platform android --profile preview
```
