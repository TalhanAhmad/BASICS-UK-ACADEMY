# BASICS UK Academy

Frontend prototype for the BASICS UK Academy medical education platform.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The deployable production output is generated in `dist/`.

## Deploying to Vercel

1. Import this project into Vercel from GitHub, or upload the project through the Vercel CLI.
2. Vercel detects the included Vite configuration automatically.
3. Build command: `npm run build`
4. Output directory: `dist`

The included `vercel.json` preserves React Router routes such as `/courses`,
`/events`, and `/team` when users open them directly or refresh the page.
