# Blog Context

A React blog reader that fetches posts from the CodeHelp blog API and lets users browse by page, category, tag, and individual blog detail pages.

## Features

- Paginated blog listing
- Blog detail pages with related posts
- Tag and category routes
- Shared app state with React Context
- Tailwind CSS styling

## Tech Stack

- React 18
- React Router 6
- Tailwind CSS
- Create React App

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
  Components/   Shared UI components
  Context/      App-level blog state and API calls
  Pages/        Route-level screens
  App.js        Route configuration and data-fetch triggers
```

## Deployment Notes

This project builds to the `build/` directory and can be deployed to GitHub Pages, Netlify, Vercel, or any static hosting service.
