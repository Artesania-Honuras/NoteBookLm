# AGENTS.md

## Purpose

This repository is a small static web project plus documentation.
Use this file as the working guide for coding agents operating in `C:\proyectos\NoteBookLm`.

## Repository Snapshot

- Root docs live in `README.md` and `docs/`.
- The only application code is in `apps/hipotevi/`.
- `apps/hipotevi/index.html` is the entry point.
- `apps/hipotevi/assets/js/index.js` contains all runtime logic.
- `apps/hipotevi/assets/css/index.css` contains all styling.
- `apps/hipotevi/data/quiz.json` contains quiz content.
- There is no `package.json`, bundler config, or test runner config in the repo today.

## Repo-Specific Instruction Files

- No root `AGENTS.md` existed at the time of analysis; this file is the new source of agent guidance.
- No `.cursorrules` file was found.
- No files were found under `.cursor/rules/`.
- No `.github/copilot-instructions.md` file was found.
- There is a Claude-specific file at `.claude/agents/project-reviewer.md`, but it is an agent definition, not a repo-wide coding standard.

## Stack And Architecture

- App stack: plain HTML, plain CSS, and plain JavaScript.
- Dependency loading: Chart.js is loaded directly from a CDN in `index.html`.
- No module system is used; the app relies on globals and DOM event handlers.
- The page is designed to run directly in a browser as a static site.
- `fetch('./data/quiz.json')` means local file access can be browser-dependent; a local HTTP server is safer than opening the file via `file://`.

## Working Commands

The repo does not currently define formal build, lint, or test scripts.
Use the commands below for development and verification.

### Start The App Locally

From `apps/hipotevi/`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Alternative if Python is unavailable and a Node environment exists globally:

```bash
npx serve .
```

### Build Command

- There is no build step.
- Treat the app as source-equals-output.
- Do not introduce a bundler or transpiler unless the task explicitly requires a tooling migration.

### Lint Command

- There is no configured lint command.
- There is no ESLint, Prettier, Stylelint, or HTML linter config in the repo.
- For now, lint by preserving existing style and `.editorconfig` settings.

### Test Command

- There is no automated test suite.
- There is no Jest, Vitest, Playwright, Cypress, or similar config.
- Validation is manual in the browser.

### Single-Test Workflow

Because there is no test runner, a "single test" means a focused manual check of the affected feature only.

Examples:

- Solvency change: update `Ingresos` and `Deudas`, then confirm DTI text, status message, and doughnut chart all update.
- Savings change: update house price, term, or rate, then confirm savings totals and table values refresh.
- Strategy change: click `Mixta` or `Fija`, then confirm rate input and tip text change.
- Quiz change: answer one question and confirm feedback, score badge, and next-question transition.
- Styling change: verify desktop width and a viewport below `1200px` because that breakpoint exists in the CSS.

### Suggested Manual Regression Pass

When you touch application code, verify these flows before finishing:

1. Page loads without console errors.
2. Charts render.
3. Quiz JSON loads successfully.
4. Inputs update table values.
5. Strategy buttons still switch rates.
6. Layout remains usable on desktop and narrower screens.

## Formatting Rules

Use `.editorconfig` as the baseline:

- Charset: `utf-8`
- Line endings: `lf`
- Indentation: spaces
- Default indent size: `4`
- Final newline: required
- Trailing whitespace: trimmed except in Markdown

File-specific settings from `.editorconfig`:

- `*.html`: 4 spaces
- `*.css`: 4 spaces
- `*.js`: 4 spaces
- `*.json`: 2 spaces according to config
- `*.md`: 2 spaces, trailing whitespace preserved
- `*.yml` / `*.yaml`: 2 spaces

Important nuance:

- `apps/hipotevi/data/quiz.json` currently uses 4-space indentation even though `.editorconfig` says 2.
- When editing existing files, prefer matching the surrounding file if changing only a small section.
- For new files, follow `.editorconfig` unless the directory already has a stronger local pattern.

## JavaScript Conventions

Observed style in `apps/hipotevi/assets/js/index.js`:

- Use plain ES6+ JavaScript; do not add TypeScript unless explicitly requested.
- Prefer `const` for values that do not change and `let` for mutable state.
- Avoid `var`; there are legacy uses in the file, but new code should not add more.
- Use semicolons consistently.
- Prefer function declarations for top-level behavior.
- Use camelCase for variables and functions, such as `loadQuizData`, `updateSavings`, and `currentQ`.
- Keep UI text in Spanish unless the task is explicitly a localization change.
- Favor small, direct DOM update functions over deep abstraction.
- Keep calculations close to where their results are rendered.
- Parse numeric input explicitly with `parseFloat(...) || 0` or an equivalent guarded approach.

### Imports And Dependencies

- There are currently no JS `import` or `export` statements.
- Third-party code is included via CDN tags in HTML.
- If you add a dependency, prefer keeping the app static unless a task explicitly asks for npm-based tooling.
- If you change third-party script sources, update CSP in `index.html` as needed.
- Prefer pinned CDN versions over floating latest URLs.

### Types And Data Shapes

- This repo has no static typing.
- Express types through stable object shapes, descriptive names, and guarded parsing.
- Keep quiz objects consistent with the existing shape: `question`, `options`, `answer`, `tip`.
- If a function expects DOM elements or numeric values, validate assumptions early.

### Naming

- JavaScript identifiers: camelCase.
- CSS classes: kebab-case.
- HTML ids: kebab-case.
- File names: lowercase, simple, and descriptive.
- Use Spanish content terminology that matches the product language.

### Error Handling

- Use `try`/`catch` around async operations that can fail, as done in `loadQuizData()`.
- Log actionable errors with context, not silent failures.
- Provide a fallback when practical; the quiz loader already falls back to inline data.
- Guard against division by zero and missing DOM nodes when modifying calculations.
- Prefer failing safely in the UI over throwing uncaught runtime errors.

## HTML Conventions

Observed style in `apps/hipotevi/index.html`:

- Keep semantic structure: `header`, `main`, `section`, `aside`, `footer`.
- Preserve the current static-site approach before introducing templating.
- Existing code uses inline event handlers like `oninput` and `onclick`; do not mix patterns carelessly within the same feature.
- If you refactor events into JS, do it consistently for the touched area.
- Keep text content Spanish-first.
- Preserve accessibility basics: labels for inputs, logical heading order, readable button text.
- Be careful with CSP when adding scripts, fonts, or remote assets.

## CSS Conventions

Observed style in `apps/hipotevi/assets/css/index.css`:

- Keep design tokens in `:root` custom properties.
- Reuse existing variables like `--primary`, `--accent`, `--success`, and `--danger` before inventing new raw colors.
- Use kebab-case class names.
- Modifier patterns are already present, such as `.badge.secondary` and `.step.completed`.
- Group related layout rules together and keep selectors readable.
- Preserve the existing visual direction unless the task is a redesign: dark glassmorphism, gradients, and strong accent colors.
- When changing layout, verify the existing `@media (max-width: 1200px)` behavior and add narrower breakpoints only when needed.

## Content And Copy

- README files and UI copy are in Spanish.
- Match the existing tone: educational, direct, and product-oriented.
- Keep financial terminology consistent across UI, docs, and quiz data.
- Do not translate strings opportunistically during unrelated code changes.

## Agent Change Guidelines

- Prefer small, targeted edits over broad rewrites.
- Do not add heavy tooling just to solve a simple static-site task.
- Keep the app runnable as plain files plus a lightweight local server.
- Preserve data flow between HTML ids, JS selectors, and CSS classes.
- When modifying calculations, update both display text and any dependent chart or table output.
- When changing DOM structure, search for selectors in JS before renaming ids or classes.

## Things To Avoid

- Do not assume npm scripts exist.
- Do not claim a build, lint, or unit test step exists when it does not.
- Do not add module imports without also planning how the browser will load them.
- Do not break CSP by adding remote assets without updating the policy.
- Do not switch the language of the UI away from Spanish unless requested.
- Do not introduce inconsistent formatting within a touched file.

## Recommended Completion Checklist

Before handing work back:

1. Re-open the page through a local server.
2. Perform a focused manual check for the changed feature.
3. Run a short regression pass on charts, inputs, and quiz flow if JS changed.
4. Confirm formatting matches the surrounding file and `.editorconfig`.
5. Mention clearly in the final response that this repo currently has no automated lint/test setup.
