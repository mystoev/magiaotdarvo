# Repository Guidelines

## Project Structure & Module Organization

The React application lives in `src/`, organized by pages, reusable components, hooks, selectors, and PHP API endpoints under `src/php/`. Static HTML, fonts, and product images are in `public/`; image files are grouped by product category. Database metadata and generation utilities are in `scripts/`. Jest tests sit beside the modules they cover and use `*.test.js`; shared test helpers are in `test/`.

## Build, Test, and Development Commands

- `npm install` installs the Node dependencies.
- `npm run dev` builds the app and starts the webpack development server.
- `npm run php` serves the built `dist/` directory on `localhost:8000`; run after building.
- `npm run build` creates a development build in `dist/`.
- `npm run build:prod` creates a production webpack build.
- `npm test` runs Jest; `npm run test:watch` runs Jest in watch mode with coverage.
- `npm run lint` checks JavaScript with ESLint; `npm run format` formats JavaScript and JSON using Prettier.
- `npm run generate:data` and `npm run generate:sql` regenerate the project data and SQL from `scripts/` metadata.

The site also requires PHP and MySQL for local use. Follow `README.md` for database setup and `.env.local` configuration; keep credentials local and out of commits.

## Coding Style & Naming Conventions

Use the existing JavaScript and React patterns. Prettier and ESLint define formatting and lint rules; use two-space indentation and keep components, hooks, and helpers in the relevant directory. Use lowercase, hyphenated filenames for page modules and descriptive `*.test.js` test names. Preserve existing naming in established modules when editing them.

## Testing Guidelines

Use Jest with the configured jsdom and React Testing Library setup. Add or update a colocated `*.test.js` file for behavior changes, and update snapshots only when rendered output intentionally changes. Run `npm test` and `npm run lint` before submitting changes.

## Commit & Pull Request Guidelines

Recent commits use short imperative subjects, for example `fix email form` or `refactor admin`. Keep commits focused and describe the action. Pull requests should explain the user-visible or technical change, note setup or configuration impacts, link related issues when available, and include screenshots for visual changes. Include the checks you ran and any known gaps.
