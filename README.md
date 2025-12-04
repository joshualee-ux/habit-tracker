# Habit Tracker

A simple, client-side habit tracking web application built with React and TypeScript.

## Features

- Add, edit, and delete habits
- Mark habits as complete/incomplete for today
- Track current and best streaks
- Data persists in localStorage
- Mobile-responsive design

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS (no frameworks)

## Project Structure

```
habit-tracker/
├── src/
│   ├── components/     # React components
│   ├── types/          # TypeScript interfaces
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Root component
│   └── index.css       # Global styles
├── index.html
├── package.json
└── vite.config.ts
```

