# Stellar Watch (STELLAR-CAPTSONE-PROJECT)

A real-time global space launch tracking dashboard for monitoring upcoming and previous space missions, live countdowns, and agency analytics.

## Live Demo

[https://stellar-captsone-project.vercel.app](https://stellar-captsone-project.vercel.app)

## Overview

Stellar Watch (configured as `Stellar` / `Space Mission Tracker` in `index.html`) provides an interactive web interface to track global space launches in real time, view mission countdowns, and explore launch agency analytics.

## Tech Stack

- **Framework & Build Tool:** React 18, TypeScript, Vite (with `@vitejs/plugin-react-swc`)
- **Styling & UI Components:** Tailwind CSS, shadcn/ui (Radix UI primitives), `class-variance-authority`, `clsx`, `tailwind-merge`, `tailwindcss-animate`, Lucide React, Framer Motion
- **State Management & Data Fetching:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), TanStack React Query (`@tanstack/react-query`), Axios
- **Routing & Forms:** React Router DOM, React Hook Form, Zod (`@hookform/resolvers`)
- **Data Visualization:** Recharts
- **Testing & Linting:** Vitest, React Testing Library, jsdom, ESLint, TypeScript ESLint

## Project Structure

```text
STELLAR-CAPTSONE-PROJECT/
├── public/                 # Static public assets
├── src/
│   ├── api/                # API client and service functions
│   ├── components/         # Reusable UI and feature components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Shared library utilities
│   ├── pages/              # Application route pages
│   ├── store/              # Redux store configuration and slices
│   ├── test/               # Test setup and test suites
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Helper utilities
│   ├── App.css             # Root application styles
│   ├── App.tsx             # Main application component and routing
│   ├── index.css           # Global styles and Tailwind directives
│   ├── main.tsx            # Application entry point
│   └── vite-env.d.ts       # Vite TypeScript environment declarations
├── components.json         # shadcn/ui configuration
├── eslint.config.js        # ESLint configuration
├── index.html              # HTML entry point and metadata
├── package.json            # Project metadata, scripts, and dependencies
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.app.json       # TypeScript app configuration
├── tsconfig.json           # Root TypeScript configuration
├── tsconfig.node.json      # TypeScript Node configuration
├── vercel.json             # Vercel deployment configuration
├── vite.config.ts          # Vite configuration
└── vitest.config.ts        # Vitest configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (or Bun, as `bun.lockb` is also included)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/averma2988225-droid/STELLAR-CAPTSONE-PROJECT
cd STELLAR-CAPTSONE-PROJECT
```

2. Install dependencies:

```bash
npm install
```

### Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the application for production
- `npm run build:dev` - Build the application in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run test` - Run tests once using Vitest
- `npm run test:watch` - Run tests in watch mode using Vitest

## Deployment

This project is configured for deployment on **Vercel** via `vercel.json`.

- Production URL: [https://stellar-captsone-project.vercel.app](https://stellar-captsone-project.vercel.app)
