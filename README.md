# LINGUA

A responsive first version of LINGUA, inspired by the supplied app showcase. The interface is in Brazilian Portuguese and the initial practice content covers English, German, Russian, and Japanese.

## Run locally

```sh
npm install
npm run dev
```

The local `.env.local` connects to the LINGUA Supabase project. To connect another environment, copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` plus `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Current scope

- First-visit onboarding to choose a language and starting track (beginner A1, intermediate B1, or advanced C1); practice progresses through six five-question stages from the selected point, with new questions and shuffled answer positions.
- Responsive dashboard, language switcher, CEFR course overview, a randomized 24-question placement screening spanning A1–C2, results, profile, and revision views.
- Supabase email/password sign-up and sign-in.
- Placement results and completion of the seeded A1 stage can be saved to Supabase for signed-in users. Other stage progress, XP, and study-day history remain in this browser in this first version.
- The practice bank is separate from the placement bank; A1 uses the starter lesson content, and A2–C2 have dedicated language-specific practice items. Listening/speaking practice, writing assessment, teacher AI, community, rankings, and admin panel are future work.
- The placement screening draws four of five author-created multiple-choice items per CEFR band, in ascending difficulty. It estimates a suggested starting level from vocabulary, grammar, and reading only; it does not assess listening, writing, or speaking and is not an official certificate. The item bank and threshold have not been psychometrically validated.
