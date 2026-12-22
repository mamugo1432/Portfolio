# Constitution — portfolio

1. Stack is fixed: Vite + React 19 + TypeScript + plain CSS per component. No new dependencies without explicit approval.
2. No spec, no code: every UI change comes from a spec in `docs/specs/`; nothing is designed on the fly.
3. Follow `docs/AGENTS.md` style: 2-space indent, single quotes, semicolons, English identifiers, Spanish UI text.
4. No `any`, no `@ts-ignore`, no dead code, no drive-by refactors outside the active spec.
5. Green gate after every task: `npm run lint` and `npm run build` must exit clean.
6. Content (experience, projects, technologies) lives in typed data structures, never hardcoded inside JSX.
7. Semantic HTML and baseline accessibility: one `h1`, alt text on images, visible focus states.
8. No tests and no test framework for now — verification is lint + build.
9. Never modify: `eslint.config.js`, `tsconfig*.json`, `package.json`, `.gitignore`, `public/`, `src/assets/`.
10. Stay a single-page app: no router, no backend, no state or CSS libraries.
