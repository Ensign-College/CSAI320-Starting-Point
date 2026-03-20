# CSAI 320 Starter Cloning Plan

Use `01-chat-basics-next16` as the baseline template for the remaining weekly GitHub Classroom repositories.

## Shared files to keep in every starter

- `package.json`
- `tsconfig.json`
- `eslint.config.mjs`
- `vitest.config.ts`
- `.github/workflows/ci.yml`
- `.env.example`
- `README.md`
- `docs/assignment.md`
- `docs/rubric-map.md`

## Week 2: `02-memory-next16`

Copy Week 1 and add:

- `prisma/schema.prisma`
- `prisma/migrations/`
- `lib/db/`
- tests for schema validity and persistence behavior
- docs focused on ERD, migrations, and memory

## Week 3: `03-tools-apis-next16`

Copy Week 2 and add:

- `lib/tools/`
- route or server action for tool invocation
- Tavily wrapper with normalized response shape
- tests for tool success and fallback behavior
- `.env.example` entries for `TAVILY_API_KEY` and `TAVILY_MAX_RESULTS`

## Week 4: `04-rag-next16`

Copy Week 3 and add:

- ingestion pipeline code
- retrieval module
- document fixtures for deterministic tests
- tests for source-grounded retrieval flow

## Week 5: `05-agent-workflows-next16`

Copy Week 4 and add:

- workflow or graph orchestration module
- explicit agent rules and state transitions
- tests for routing and multi-step behavior

## Week 6: `06-production-hardening-next16`

Copy Week 5 and add:

- navigation and validation polish
- deployment-readiness checks
- security and environment validation tests
- production checklist docs

## Week 7: `07-capstone-submission`

Use Week 6 as the submission baseline and add:

- final acceptance tests
- architecture and decision documentation
- evidence checklist for demo, deployment, and defense
