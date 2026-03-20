Continue from the existing CSAI 320 starter repo work. Week 1 is already scaffolded and verified in `/Users/curtisjensen/Development/SCHOOL/csai_320/CSAI320-Starting-Point/starters/01-chat-basics-next16`.

Now build Week 2 as the next GitHub Classroom starter at `/Users/curtisjensen/Development/SCHOOL/csai_320/CSAI320-Starting-Point/starters/02-memory-next16`.

Requirements:
- Follow the course planning docs in:
  - `/Users/curtisjensen/Development/SCHOOL/csai_320/CSAI320-Starting-Point/CSAI320-Overarching-Design.md`
  - `/Users/curtisjensen/Development/SCHOOL/csai_320/CSAI320-Starting-Point/CSAI320-7-Week-Outline.md`
  - `/Users/curtisjensen/Development/SCHOOL/csai_320/CSAI320-Starting-Point/CSAI320-GitHub-Classroom-Implementation-Plan.md`
- Reuse Week 1 as the baseline structure where appropriate.
- Add Week 2 memory/data concerns:
  - Prisma setup
  - initial schema for user, conversation/session, and message relationships
  - starter database access layer
  - deterministic tests for schema/persistence behavior
  - updated `.env.example`
  - Week 2 `README.md`, `docs/assignment.md`, and `docs/rubric-map.md`
  - CI that still runs lint, typecheck, and integration tests
- Keep the starter scaffolded, not fully “finished” for students.
- Preserve the same pragmatic pattern as Week 1: runnable baseline app, clear TODO points, deterministic CI, no live-service dependency in tests.
- Verify your work by running the smallest steps separately:
  1. lint
  2. typecheck
  3. tests
- Give short progress updates as you go, and summarize final status with what passed and any remaining risks.
