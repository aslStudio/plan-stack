# Project conventions

- Use four spaces for indentation. Run `npm run format` after editing source files.
- Import packages first, then `@/app`, `@/processes`, `@/pages`, `@/widgets`, `@/features`, `@/entities`, `@/shared`, `../`, and `./`. Separate groups with one blank line. Prefer relative imports within the same directory or its parent; use `@/` for other renderer imports.
- Declare React components as `const Component: React.FC<Props> = () => {}` and import `React` whenever JSX or the `React` namespace is used.
- Run `npm run lint`, `npm run typecheck`, and the relevant build after changing code.
