# Portfolio

Personal portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4. Bilingual (EN / FR).

## Run locally

```bash
npm install
cp .env.example .env   # contact form endpoint
npm run dev
```

## Adding a project

Add an entry to **both** `src/data/english/projects.en.ts` and `src/data/french/projects.fr.ts`:

- `image`: card thumbnail (`public/images/projects/*.webp`, ~1200px wide)
- `gallery`: up to 3 screenshots shown in the project modal
- `readme`: sections (`title` + `text` and/or `items`) shown in the modal
- `specs`: label / value pairs (stack, hosting, ...)
- `note` (optional): heads-up shown in the modal (e.g. free-tier cold start)
- omit `demoUrl` / `githubUrl` when there is no public demo or repository

## Scripts

| Command           | Description             |
| ----------------- | ----------------------- |
| `npm run dev`     | Start the dev server    |
| `npm run build`   | Type-check and build    |
| `npm run lint`    | Run ESLint              |
| `npm run preview` | Preview the build       |
