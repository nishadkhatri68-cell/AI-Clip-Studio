# AI Clip Studio

A responsive Hindi-first text-to-video website using fal.ai Kling 3.0 Standard.

## Requirements
- Node.js 20+
- A fal.ai account and API key
- Internet access in the browser (the fal client SDK is loaded from esm.sh)

## Run locally
1. Extract this ZIP and open a terminal in this folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Put your real fal key in `.env`: `FAL_KEY=your_real_key`.
5. Run `npm start`.
6. Open `http://localhost:3000`.

## How the secure proxy works
- The browser configures `@fal-ai/client` with `proxyUrl: "/api/fal/proxy"`.
- Express mounts the official `@fal-ai/server-proxy/express` middleware at that route.
- The proxy reads `FAL_KEY` from the server environment and adds it to requests sent to fal.ai.
- The API key is never included in `public/index.html` or browser JavaScript.
- `/api/health` reports whether the server has a key configured; it never returns the key.

## Security before public launch
This starter does not include user accounts, authentication, per-user quotas, rate limits, abuse controls, payments, or persistent video history. Add these before opening the proxy to the public, otherwise visitors may consume your fal credits. Keep `.env` private and never upload it to GitHub. The generated video URL is supplied by fal.ai; copy outputs to storage you control if you need durable hosting.

## Model and billing
Uses `fal-ai/kling-video/v3/standard/text-to-video`. Provider pricing and model availability can change; check the current model page before enabling paid public usage:
https://fal.ai/models/fal-ai/kling-video/v3/standard/text-to-video/api

Proxy reference:
https://fal.ai/docs/documentation/model-apis/inference/server-side
