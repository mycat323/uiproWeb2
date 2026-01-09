# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite project for a SaaS product landing page called "ProductHub". The application uses Tailwind CSS v4 for styling and is configured with modern tooling including ESLint and TypeScript strict mode.

## Development Commands

### Start Development Server
```bash
npm run dev
```
Starts Vite dev server with HMR (Hot Module Replacement).

### Build for Production
```bash
npm run build
```
Runs TypeScript compiler (`tsc -b`) followed by Vite build. Output goes to `dist/` directory.

### Lint Code
```bash
npm run lint
```
Runs ESLint on all TypeScript/TSX files using the flat config format.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing.

## Architecture

### Component Structure
The application follows a simple component-based architecture:

- **App.tsx**: Main application component that composes all sections and includes the footer
- **components/**: Contains all reusable UI components
  - `Hero.tsx`: Landing page hero section with CTA buttons
  - `Features.tsx`: Product features showcase
  - `Pricing.tsx`: Pricing tiers and plans
  - `Testimonials.tsx`: Customer testimonials section

All components are functional components using TypeScript with React.FC type annotations.

### Styling Approach
- **Tailwind CSS v4**: Uses the new `@import "tailwindcss"` syntax in `index.css`
- **PostCSS**: Configured with `@tailwindcss/postcss` plugin and autoprefixer
- **No Tailwind config file**: Tailwind v4 uses CSS-based configuration instead of `tailwind.config.js`
- Utility-first approach with responsive design classes (sm:, md:, lg: breakpoints)
- Gradient backgrounds and modern UI patterns (shadows, transforms, transitions)

### TypeScript Configuration
- **Strict mode enabled**: All strict type checking options are on
- **Project references**: Uses separate configs for app (`tsconfig.app.json`) and tooling (`tsconfig.node.json`)
- **Bundler module resolution**: Configured for Vite's bundler
- **No emit**: TypeScript is used only for type checking, Vite handles transpilation
- Unused locals and parameters are flagged as errors

### Build Tool (Vite)
- Uses `@vitejs/plugin-react` for React Fast Refresh via Babel
- Default Vite configuration with minimal customization
- Development server runs on default port (typically 5173)

## Key Dependencies

- **React 19.2.0**: Latest React with new features
- **Tailwind CSS 4.1.18**: Latest major version with new CSS-first configuration
- **TypeScript 5.9.3**: Strict type checking
- **Vite 7.2.4**: Fast build tool and dev server

## ESLint Configuration

Uses flat config format (`eslint.config.js`) with:
- TypeScript ESLint recommended rules
- React Hooks plugin for hooks linting
- React Refresh plugin for Vite HMR
- Ignores `dist/` directory
- Targets browser globals

## Important Notes

- This project uses Tailwind CSS v4, which has a different configuration approach than v3 (CSS-based instead of JS config file)
- The PostCSS config uses `@tailwindcss/postcss` instead of the traditional `tailwindcss` plugin
- All components use inline Tailwind classes; there are no separate CSS modules or styled-components
