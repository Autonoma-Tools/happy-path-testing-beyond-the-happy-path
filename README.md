# Happy Path Testing: Companion Code

Companion code for the happy path testing taxonomy article: a canonical happy-path Playwright checkout test, a representative coding-agent-generated test, and the underspecified prompt that produces it.

> Companion code for the Autonoma blog post: **[Happy Path Testing: Beyond the Happy Path](https://www.getautonoma.com/blog/happy-path-testing-beyond-the-happy-path)**

## What's here

- `tests/checkout-happy-path.spec.ts` — a canonical, human-written happy-path Playwright test for a checkout flow.
- `tests/agent-generated-checkout.spec.ts` — a representative test produced by a coding agent given the underspecified prompt in `prompts/`.
- `prompts/cursor-checkout-prompt.txt` — the exact underspecified prompt that yields the agent-generated test.

Reading the two tests side by side is the point: same flow, different style, neither one covers the cases that actually break in production.

## Requirements

- Node 20+
- Playwright (installed automatically via the steps below)

## Quickstart

```bash
git clone https://github.com/Autonoma-Tools/happy-path-testing-beyond-the-happy-path.git
cd happy-path-testing-beyond-the-happy-path
npm install
npx playwright install
BASE_URL=http://localhost:3000 npx playwright test
```

The tests assume a Shopify-style checkout at `BASE_URL`. They will not pass against a real running app without one — they are reference artifacts for the blog post, not a runnable test suite for an Autonoma demo.

## Project structure

```
.
├── README.md
├── LICENSE
├── package.json
├── playwright.config.ts
├── .gitignore
├── prompts/
│   └── cursor-checkout-prompt.txt
└── tests/
    ├── checkout-happy-path.spec.ts
    └── agent-generated-checkout.spec.ts
```

## A note on the agent-generated test

`tests/agent-generated-checkout.spec.ts` is illustrative, not a recommended template. It is what a coding agent will typically write when handed a one-line prompt. The blog post argues this is the failure mode worth understanding: agents produce confident, single-path tests that miss the cases (qty=0, expiry format, currency, abandoned carts) where real bugs live.

## About

This repository is maintained by [Autonoma](https://getautonoma.com) as reference material for the linked blog post. Autonoma builds autonomous AI agents that plan, execute, and maintain end-to-end tests directly from your codebase.

If something here is wrong, out of date, or unclear, please [open an issue](https://github.com/Autonoma-Tools/happy-path-testing-beyond-the-happy-path/issues/new).

## License

Released under the [MIT License](./LICENSE) © 2026 Autonoma Labs.
