# User Directory (`databasetask`)

A responsive User Directory web application developed through the full Software Development Life Cycle (SDLC).

## Live Demo

- **GitHub Pages:** [https://omeribrahimov610-dev.github.io/databasetask/](https://omeribrahimov610-dev.github.io/databasetask/)

## Features

- Search team members by name, email, or department (case-insensitive with whitespace trimming)
- Filter users by role (`All Roles` or a specific role)
- Sort users by Name (A-Z / Z-A), Role (A-Z), or Department (A-Z)
- Safe DOM rendering and accessible empty-state reset controls
- Unit-tested filtering (`js/filter.js`) and sorting (`js/sort.js`) modules using `node:test`
- Automated code quality checks with ESLint, Prettier, and GitHub Actions CI

## Getting Started

```bash
npm install
npm test
npm run lint
npm run format:check
```

### Available Scripts

| Command                | Description                                             |
| ---------------------- | ------------------------------------------------------- |
| `npm test`             | Run unit tests using Node's built-in `node:test` runner |
| `npm run lint`         | Lint JavaScript files with ESLint                       |
| `npm run format`       | Format project files with Prettier                      |
| `npm run format:check` | Verify formatting without modifying files               |

## Project Structure

```text
databasetask/
├── .github/workflows/ci.yml
├── css/styles.css
├── js/
│   ├── app.js
│   ├── filter.js
│   ├── sort.js
│   └── users.js
├── tests/
│   ├── filter.test.js
│   └── sort.test.js
├── eslint.config.js
├── index.html
└── package.json
```

## SDLC Reflection

### Which SDLC phase was the hardest for you, and why?

The **Implementation/Refactoring & CI/CD Deployment** phase (bridging development, automated testing, and deployment) was the hardest part.

1. **Decoupling logic for testability:** Initially, the filtering logic lived directly inside the DOM-coupled script (`js/app.js`). Extracting it into a pure, reusable module (`js/filter.js`)—and doing the same for sorting (`js/sort.js`)—required carefully separating state/data transformations from DOM manipulation while ensuring edge cases (such as trimmed whitespace, nullish fields, and non-mutating sorting) behaved identically in both the browser and `node:test`.
2. **Environment & automation alignment:** Configuring ESLint, Prettier, GitHub Actions, and GitHub Pages meant every tool had to agree on module format (`"type": "module"`), Node.js version compatibility, and repository permissions (such as OAuth token scopes for pushing GitHub Actions workflows). Getting the full pipeline green across local checks and CI required methodical verification at each step.
