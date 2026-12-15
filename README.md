# Progress Clocks

An interactive, browser-based progress clock application designed for tabletop role-playing games (TTRPGs), game masters, and players.

## Overview

Progress Clocks provides a simple visual way to track obstacles, objectives, threats, and ongoing events during tabletop gaming sessions.

Create, customize, and manage multiple progress clocks without requiring an account or installing additional software.

## Planned Features

- Create and manage multiple progress clocks
- Customize clock names, colors, and segment counts
- Interactive clock segments
- Increment, decrement, and reset progress
- Preconfigured clock templates
- Clock history and management
- Local browser storage
- JSON import and export
- Responsive design
- Light and dark modes

## Clock Types

- Simple Clock
- Danger Clock
- Racing Clocks
- Linked Clocks
- Mission Clock
- Tug-of-War Clock
- Long-Term Project Clock
- Faction Clock

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS v4 | Styling |
| SVG | Interactive clock rendering |
| LocalStorage | Client-side persistence |
| GitHub Actions | Continuous integration |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/JasonRhoads/progressclocks.git
cd progressclocks
npm install
npm run dev
```

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Development Workflow

- `main` — Production-ready code
- `develop` — Development and integration
- `feature/*` — Individual features and improvements
- `fix/*` — Bug fixes

## Project Status

Currently in active development.

**Target release:** v0.1.0

## Website

https://progressclocks.com