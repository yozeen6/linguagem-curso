# LINGUA

A responsive first version of LINGUA, inspired by the supplied app showcase. The interface is in Brazilian Portuguese and the initial practice content covers English, German, Russian, and Japanese.

## Run locally

```sh
npm install
npm run dev
```

The local `.env.local` connects to the LINGUA Supabase project. To connect another environment, copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` plus `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Current scope

- Responsive dashboard, language switcher, CEFR course overview, interactive A1 practice, a randomized 24-question placement screening spanning A1–C2, results, profile, and revision views.
- Supabase email/password sign-up and sign-in.
- Placement results and completion of the starter lesson are saved to Supabase for signed-in users. Guest progress remains in this browser; XP and study-day history are local in this first version.
- One published A1 starter lesson and 20 sample exercises are seeded in Supabase. The question prompts are loaded from the database; the full curriculum, listening/speaking assessment, teacher AI, community, rankings, and admin panel are future work.
- The placement screening draws four of five author-created multiple-choice items per CEFR band, in ascending difficulty. It estimates a suggested starting level from vocabulary, grammar, and reading only; it does not assess listening, writing, or speaking and is not an official certificate. The item bank and threshold have not been psychometrically validated.
