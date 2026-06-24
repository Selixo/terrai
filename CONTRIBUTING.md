# Contributing to Terrai

## Local Setup

```bash
git clone <repo>
cd terrai
npm install
cp .env.example .env.local
# complete .env.local
npm run dev
```

## Workflow

1. Create a branch from `main`: `git checkout -b feat/feature-name`
2. Write code according to the conventions below
3. Commit using conventional commits
4. Open a Pull Request to `main`

## Conventional Commits

Format: `type(scope): description in Polish or English`

```
feat(pdf): add generation of the geology section
fix(uldk): handle timeout on API response
chore(deps): update next to 16.3.0
docs(agents): add example prompts
```

Allowed Types: `feat`, `fix`, `chore`, `docs`, `style`, `refactor`, `test`, `perf`, `ci`, `revert`

## Code Conventions

- **TypeScript strict** — zero `any`, zero `// @ts-ignore`, no explanatory comments
- **Components** — one file = one component, named export (not default)
- **API Routes** — input validation via Zod, always
- **Env vars** — on the server side, do not use `NEXT_PUBLIC_` if it doesn't need to be in the client
- **Secrets** — never in code, never in commits. Use `.env.local`

## Pull Requests

- One PR = one logical change
- PR description: what, why, how to test
- Don't merge without CI
