# Angular Clean Architecture Template

A production-ready Angular template focused on:

1. Layered architecture
2. Framework decoupling via ports and adapters
3. High scalability through feature slices and strict boundaries

## Architecture

`src/app` is organized by layers:

- `domain`: enterprise rules (entities, repository ports)
- `application`: use cases orchestrating domain behavior
- `infrastructure`: adapters (HTTP, in-memory, provider wiring)
- `presentation`: UI routes/pages/components
- `core`: cross-cutting concerns (tokens, interceptors)

Dependency flow is inward only:

- `presentation` -> `application` -> `domain`
- `infrastructure` -> `domain`
- `domain` never imports Angular-specific APIs

## Example Feature Included

A `tasks` vertical slice demonstrates:

- Domain port: `TaskRepositoryPort`
- Application use cases: get/create/toggle task completion
- Infrastructure adapters: HTTP + in-memory repository
- Presentation route: `/tasks`

## Configuration

Environment files:

- `src/environments/environment.ts` (dev): mock adapter enabled
- `src/environments/environment.prod.ts` (prod): HTTP adapter enabled

`APP_ENV` and `TASK_REPOSITORY` are wired in `src/app/infrastructure/task/task.providers.ts`.

## Path Aliases

Configured in `tsconfig.json`:

- `@app/*`, `@domain/*`, `@application/*`, `@infrastructure/*`, `@presentation/*`, `@core/*`, `@env/*`

## Run

```bash
npm install
npm start
```

## Build for Production

```bash
npm run build
```

## Testing

```bash
npm test
```

## Scaling Guidelines

- Add each business capability as a feature slice under `presentation/features/*`
- Keep business rules in `domain` and `application`, never in components
- Expose integrations via ports in `domain` and implement adapters in `infrastructure`
- Keep app wiring in provider factories to support runtime swapping (mock, HTTP, GraphQL, etc.)
