# AI Wealth Coach – Fintech Prototype

A modern, responsive React web app for a PM internship prototype. Built with **Vite**, **React**, and **Tailwind CSS**.

## Features

- **Onboarding flow** – 3-step quiz to determine risk appetite (Conservative, Balanced, Aggressive). Result is stored and used in the chat context.
- **Chat interface** – Axis Bank–style (burgundy/white) chat where users can ask questions. Mock AI responds to topics like Mutual Fund vs FD, SIP, tax saving, emergency fund, risk profiles, and retirement.
- **Compounding calculator** – Interactive chart (Recharts) showing growth over 5, 10, and 20 years based on monthly surplus and expected annual return.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm run preview` – Preview production build

## Tech stack

- **Vite** – Build tool
- **React 19** – UI
- **React Router 6** – Routing
- **Tailwind CSS 3** – Styling (burgundy/white theme)
- **Recharts** – Compounding chart
