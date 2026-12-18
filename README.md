# Om Kherkar — Developer Portfolio

A responsive React + Vite portfolio website with a dark editorial visual style.

## Run locally

```bash
npm install
npm run dev
```

## Before publishing

1. Open `src/main.jsx`.
2. Update `profile.email`, `profile.github`, and `profile.linkedin`.
3. Replace the sample repository URLs in the `projects` array with your actual GitHub repositories.
4. Verify the project descriptions and internship details.
5. Add your resume as `public/resume.pdf` (create the `public` folder if needed), then update or add a Resume link if you want it in the navigation.
6. Replace any skills or project technologies that don't reflect your current experience.

## Build

```bash
npm run build
```

## Deploy on GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Choose **GitHub Actions** as the build and deployment source.
4. Add a workflow that installs dependencies, runs `npm run build`, and deploys the `dist` folder using the official GitHub Pages Actions.
5. Alternatively, deploy to Vercel by importing the repository; Vite is detected automatically.

The Vite config uses `base: "./"` so the built assets use relative paths.
