# CSAI 320 Week 1 Chat Starter

This project is the Week 1 GitHub Classroom starter for CSAI 320. Students begin with a working Next.js 16 shell, a simple chat API route, and integration tests that verify the basic chat flow.

## Architecture

`browser -> Next.js route -> model provider -> route response -> UI`

## Setup

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run test:integration
```

## Environment Variables

- `OPENAI_API_KEY`: required only for live provider calls
- `OPENAI_MODEL`: model name used by the server route
- `NEXT_PUBLIC_APP_NAME`: title shown in the UI

Tests do not require a live provider because they mock AI responses.

## Project Structure

- `app/`: App Router entry points and API route
- `components/`: UI components students will extend
- `lib/ai/client.ts`: server-side model wrapper
- `docs/`: assignment handout, rubric mapping, and AI usage log template
- `tests/integration/`: deterministic Week 1 validation suite
- `.github/workflows/ci.yml`: GitHub Actions validation
