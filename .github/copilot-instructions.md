# Repository Agent Instructions

Follow these shared rules for every change in this repository.

## Project overview

- This is a small CSE 122 HTML/CSS repository.
- Assignment work is stored in standalone numbered directories from `ex01/` through `ex26/`.
- Each exercise is standalone: its entry page is `exNN/index.html`, with styles in `exNN/css/style.css` and images in `exNN/images/`.
- Some exercises also use plain JavaScript in `exNN/js/script.js`; there is no framework or module system.
- The README contains only the repository name unless a task asks to update it.
- There is no package manifest, build system, framework, or automated test suite.
- Exercise pages are Vietnamese-language HTML pages that use plain HTML/CSS and local image assets.

## Working in this repository

- Inspect the target exercise directory before editing and preserve any existing exercise-specific patterns.
- Keep changes isolated to the requested exercise unless the task explicitly asks to update shared or multiple exercises.
- Use the next available numbered directory for a separate exercise (currently `ex27/`); do not rename or merge existing exercise folders.
- Keep `index.html` at the exercise directory root.
- Keep styles in `css/` and images in `images/` within the same exercise directory.
- Use relative paths that continue to work when the exercise is opened directly in a browser.
- Preserve the Vietnamese content and UTF-8 text unless a task explicitly requires changing copy.
- Do not introduce dependencies, generated configuration, JavaScript frameworks, or build tooling unless explicitly requested.
- Reuse an exercise's existing section or wrapper classes before introducing new layout classes.
- Keep assets at their exercise-local path; for example, `ex05/images/rose.jpeg` is referenced by `ex05/index.html` as `images/rose.jpeg`.

## HTML conventions

- Keep HTML documents complete and well-formed: `<!DOCTYPE html>`, `html`, `head`, and `body`.
- Match the existing document language and include `<meta charset="UTF-8">` and a responsive viewport meta tag.
- Use semantic elements and meaningful headings.
- Give content images descriptive `alt` text and decorative images empty `alt` text.
- Link local stylesheets from the exercise directory, for example `css/style.css`.
- Link local image assets relative to `index.html`, for example `images/greatwall.jpg`.
- Prefer heading and section structure already used by the target exercise; do not change existing copy or IDs unless the task requires it.

## CSS conventions

- Follow the existing plain CSS style and keep rules scoped to the relevant class or element.
- Preserve existing layout behavior unless the requested change alters it.
- Include mobile behavior with `@media` queries when layout changes affect small screens.
- Use existing local conventions for spacing and formatting; do not reformat untouched CSS.
- Use readable hex or `rgba()` values and ensure text remains readable against its background.
- Use responsive breakpoints and check that layouts remain usable at a narrow viewport.

## JavaScript conventions

- Keep JavaScript as standalone browser code in the target exercise's `js/script.js`.
- Load it with `<script src="js/script.js"></script>` near the end of the target exercise's `index.html`.
- Use plain DOM APIs and existing exercise-specific names and classes; do not introduce a framework or package.
- Keep new selectors tied to elements in that exercise and guard them from null where the exercise initializes optional UI.
- For relative asset updates, use paths rooted at the exercise page, such as `images/00.gif`.
- Preserve Vietnamese user-facing text and UTF-8 text unless the task explicitly requests copy changes.

## Validation and completion

- Inspect the final diff and verify that only intended files changed.
- For HTML or CSS changes, validate local stylesheet and image paths against the target exercise directory.
- For JavaScript changes, run `node --check exNN/js/script.js` against the affected exercise when Node.js is available.
- When visual verification is needed, serve the repository with `python3 -m http.server 8000` and open the relevant `exNN/index.html` in a browser.
- At minimum, check the page at a desktop and narrow viewport.
- Report that no automated test/build command exists if no validation runner is available.
