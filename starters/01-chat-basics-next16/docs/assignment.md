# Assignment 01: Chat Foundations

## Problem Scenario

Build the first useful AI feature in a product: a simple chat interaction that sends one user message to a backend route and shows an assistant response in the interface.

## What You Will Build

- a basic chat screen
- a backend route at `app/api/chat/route.ts`
- a simple model wrapper in `lib/ai/client.ts`
- a visible assistant response after the user submits a message

## Setup

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Commands

```bash
npm run lint
npm run typecheck
npm run test:integration
```

## Required Student Work

- trace one message from browser to route and back
- finish or improve the chat request wiring
- refine the server prompt and response behavior
- verify empty input is handled safely
- document how GitHub Copilot helped and what you verified yourself

## Submission Artifacts

- pushed repository with passing CI
- working demo of the chat flow
- completed `docs/ai-usage-log-template.md`

## Copilot Reminder

Use Copilot as an assistant, not as an autopilot. Read every suggestion, test every change, and be able to explain the code path.

## Troubleshooting

- If the app does not start, confirm you ran `npm ci`.
- If the live provider call fails, confirm `OPENAI_API_KEY` is set in `.env.local`.
- If tests fail, make sure you did not change the response shape returned by the route.
