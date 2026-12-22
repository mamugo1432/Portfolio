# AGENTS.md — portfolio

## Project
Personal portfolio web app (single-page, no backend, no router).
Stack: Vite 8 + React 19 + TypeScript ~6.0, plain CSS per component (no CSS
framework, no Tailwind), ESLint 10 flat config.
The redesign is **spec-driven**: every change to the UI must come from a spec
in `docs/specs/`. This project has **no test suite** and none will be added.

## Commands
- Dev server: `npm run dev`
- Typecheck + build: `npm run build`  (`tsc -b && vite build`)
- Lint: `npm run lint`
- Preview production build: `npm run preview`
- Tests: none exist. **Do not** create a test framework, test files, or test
  scripts.

## Style and conventions
- TypeScript ~6.0 with the repo's strict flags (`noUnusedLocals`,
  `noUnusedParameters`, `verbatimModuleSyntax`): use `import type` for types.
- Formatting: 2-space indent, single quotes, semicolons required.
  (Existing files are inconsistent — normalize them to this style only when a
  spec touches them.)
- Components: `src/components/<Name>/<Name>.tsx` + `<Name>.css`,
  one default export per component; shared types in `src/` or next to the
  component that owns them.
- Naming: PascalCase for components/types, camelCase for variables/functions
  and props. File names match the component name exactly (fix existing typos,
  e.g. `CardExerience.tsx`, only when the spec touches that file).
- Language: identifiers in English; UI text, comments and docs in Spanish.
- Data (experience, projects, technologies) lives in typed arrays/objects,
  not hardcoded in JSX — keep content separate from presentation.
- Accessibility: semantic HTML (`header/main/section/article/footer`), one
  `h1` per page, alt text on images, visible focus states.

## Rules
- Read `docs/constitution.md` and the active spec (`docs/specs/<name>.md`)
  before touching any code. If the spec does not exist yet, ask for it instead
  of improvising the design.
- Implement only what the active spec describes. No drive-by refactors, no
  extra sections, components or animations beyond the spec.
- Do not add without asking first: new dependencies, a router, state
  libraries, CSS frameworks, TypeScript config changes, tests, or new npm
  scripts.
- Do not modify: `eslint.config.js`, `tsconfig*.json`, `package.json`
  (except scripts strictly required by an approved spec), `.gitignore`,
  `public/` or `assets/` (`src/assets/`).
- Keep the build green: no `any`, no `@ts-ignore`, no dead code left behind.

## After finishing any task
- `npm run lint` must exit with no errors.
- `npm run build` must complete without TypeScript or bundling errors.
- Update the spec in `docs/specs/<name>.md` to reflect what was actually
  implemented, and note any deviation from it.
