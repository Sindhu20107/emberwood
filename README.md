# Emberwood

A React Native / Expo app helping children aged 7–12 who are newly diagnosed
with Type 1 diabetes learn about and build confidence managing their condition.
A United for Diabetes (UFD) project.

---

## Safety scope — read first

This is a **pre-clinical prototype**. It does not collect, store, display or
transmit real glucose data.

- Every glow activity uses **clearly labelled fictional practice numbers**.
  Practice values live in component state only and are never saved, sent, or
  shown on the parent dashboard.
- Rewards come from finishing **lessons, games and activities** — never from
  logging daily and never from any particular glucose reading.
- No dosing, diagnosis or treatment guidance appears anywhere in the app.
- Age is collected as a **band** (7–9 or 10–12), never an exact age or birthdate.
- No photos, last names, location, contacts, microphone or camera access.
- Nothing is persisted between launches: there is no database, no analytics,
  and no network calls.

Out of scope until a separate clinical and privacy review: real glucose entry,
saved history, high/low alerts, parent views of real measurements, and any
CGM / pump / health-record integration.

---

## Running it

Requires Node 18 or newer.

```bash
npm install
npm run setup        # pins packages to your Expo SDK — do not skip
npx expo start
```

Then:
- press `i` for the iOS simulator (macOS + Xcode)
- press `a` for the Android emulator (Android Studio)
- or scan the QR code with the **Expo Go** app on a physical phone

`npm run setup` runs `expo install --fix`, which aligns every dependency with
your installed Expo SDK. Most "unable to resolve module" or version-mismatch
errors on first run are fixed by that one command.

---

## The demo flow

Nine screens:

| # | Screen | What it shows |
|---|---|---|
| 1 | Parent Sign Up | Parent-first onboarding. A child cannot create an account. |
| 2 | Child Profile | Nickname, age **band**, 4-digit parent PIN. |
| 3 | Design Your Ember | Pick Ember's colour and a cosmetic accessory. |
| 4 | Home | Greeting, lesson progress, and tiles into the rest of the app. |
| 5 | Ember's World | The lesson map — five lands, unlocked by finishing lessons. |
| 6 | Ember's Insulin Key | A four-part lesson: intro, story, activity, quiz, recap. |
| 7 | Carb Detective | Sort four foods by whether they contain carbs, with a short neutral explanation each time. |
| 8 | My Rewards | Badge ceremony, badge gallery, Spark Points shop (cosmetic only). |
| 9 | Parent Dashboard | Lessons, badges and participation. No glucose values of any kind. |

Onboarding runs straight through (sign-up → child profile → avatar → home).
From Home, the tiles reach the lesson map, the game, rewards and the grown-up
area, and the lesson map opens the lesson and the game.

Spark Points and badges carry across screens, so finishing the lesson and the
game changes what the rewards page and the parent dashboard show.

---

## Project structure

```
emberwood-app/
├── App.js                       navigation stack + font loading
├── app.json                     Expo config
├── src/
│   ├── theme.js                 colours, fonts, age bands, spacing, radii
│   ├── state.js                 in-memory app state (deliberately not persisted)
│   ├── components/
│   │   ├── Ember.js             the mascot, drawn as SVG
│   │   └── ui.js                Button, Card, SparkPoints, ProgressBar, Tag
│   └── screens/
│       ├── ParentSignUpScreen.js
│       ├── ChildProfileScreen.js
│       ├── AvatarScreen.js
│       ├── HomeScreen.js
│       ├── LessonMapScreen.js
│       ├── LessonScreen.js
│       ├── GameScreen.js
│       ├── RewardScreen.js
│       └── ParentDashboardScreen.js
```

---

## Design system

Taken from the "Visual Identity" page of the Figma file, so the app and the
designs stay in sync. All tokens live in `src/theme.js`.

**Child UI** — Grape `#7B5CFA` (primary action), Grape Shadow `#5A3FD1`,
Cream `#FFF8EC` (background), Ink `#2A2540` (text), Ember `#FF7A2F` (brand).

**Ember's glow, glucose moods only** — Golden `#FFC83D` in range,
Toasty `#FF7A2F` high, Icy `#4AA8F0` low. These three are fixed so their
meaning never shifts, and they are only ever driven by a fictional practice
number.

**Rewards & practice** — Mint `#2CC79A` (Spark Points), Mint Soft `#DDF7EE`,
Lavender `#EEE9FF` (practice mode).

**Parent UI** — Teal `#0F6F78`, Teal Soft `#E3F2F3`, Slate `#F5F8F9`.

**Type** — Fredoka for child display text, Nunito for child body text, Inter
throughout the parent area so the grown-up side reads as a different space.

---

## Accessibility

- Buttons, radio groups, checkboxes and progress bars carry roles and labels.
- Glow results always pair colour with words and an icon — never colour alone.
- Child-facing buttons are large with clear labels; body text is 15px or more.

---

## Status

Built: the full nine-screen flow above, with working navigation, form
validation, a scored lesson quiz, and a playable sorting game.

Reusable components in `src/components/`: Button (child / parent / secondary),
Card, ProgressBar, SparkPoints, Tag, and the Ember mascot.

Next: the remaining lessons in Body Kingdom and Adventure Town, Build Ember's
Plate, the Ask a Grown-Up library, Family Link setup, and notification
settings.
