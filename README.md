# Circular calendar

The whole year on one screen: 52 weeks arranged as rays around a circle, Monday on the rim, Sunday closest to the centre. Past days are dimmed; the current week and today are outlined.

Live: https://mrblunderovich.github.io/calendar/

## Stack

Vite · React 19 · TypeScript · Tailwind CSS v4 · date-fns · oxlint · Prettier

## Scripts

```sh
npm install
npm run dev      # dev server at http://localhost:5173/calendar/
npm run build    # type-check and build to dist/
npm run lint     # oxlint
npm run format   # prettier
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`. A Husky pre-push hook runs lint and build first.
