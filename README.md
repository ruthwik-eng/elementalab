# ElementaLab

ElementaLab is an interactive periodic table for learning the elements. Explore element properties, save elements to a study list, and practice with flashcards and quizzes. Ask AI answers questions from an element’s detail panel.

[Open the live app](https://elementalab-project.web.app/)

## Filter the periodic table

Open **All Elements** on the Table tab and choose a filter for physical state, metallicity, or natural occurrence. Matching elements stay active and the others dim so the table keeps its layout. Select **All Elements** again to reset the filter.

## Run locally

Use Node.js 22 and npm. Install the locked dependencies and start Vite.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` and sign in. The app uses Firebase Authentication and Cloud Firestore for accounts and profiles.

To configure Ask AI, add `VITE_GEMINI_API_KEY` to `.env.local` before starting Vite. Ask AI uses Gemini 3.5 Flash-Lite. For projects with Google Search grounding quota, set `VITE_GEMINI_GOOGLE_SEARCH=true` to include web sources. Restart Vite or rebuild after changing either setting.

Keep `.env.local` out of Git. Vite includes `VITE_` variables used by the app in the browser bundle.

## Deploy to Firebase Hosting

Sign in to the Firebase CLI with an account that has Hosting access to `elementalab-project`, then build and deploy.

```sh
npm run build
firebase deploy --only hosting --project elementalab-project
```

`npm run preview` serves the production build locally for a pre-deployment check.
