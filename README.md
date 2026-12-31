# Anik Kumar — Portfolio

Dark, cinematic personal portfolio for **Anik Kumar**, software engineer
(IIIT Ranchi, B.Tech ’27) building reliable backends and LLM-powered
products.

**Live:** https://anik-portfolio-dusky.vercel.app/

## What's inside

- Giant typographic hero with availability status and a bento proof grid
  (2 internships, 650+ DSA problems, LeetCode Knight)
- Skills marquee
- Three editorial case studies with architecture flows and proof checklists:
  AI SEO Rank Tracker (live), Distributed Task Queue, and an
  evaluation-first AI Customer Support Agent
- Experience timeline (Maasi, Sanvro), capabilities grid, and a
  copy-email contact section
- Scroll reveals, cursor glow, film grain, fully responsive,
  `prefers-reduced-motion` support, zero extra dependencies

Built with React + Vite. The prompt behind this design lives in
[`COPILOT_PROMPT.md`](./COPILOT_PROMPT.md) — paste it into GitHub Copilot
in VS Code to iterate in the same direction.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Docker

```bash
docker build -t anik-portfolio .
docker run --rm -p 8080:80 anik-portfolio
```

Open `http://localhost:8080` in your browser.
