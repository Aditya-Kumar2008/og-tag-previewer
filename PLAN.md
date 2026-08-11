# Project: og-tag-previewer

## Problem
When frontend developers and marketers share a link to their new landing page on Twitter, LinkedIn, or Discord, it often looks broken—missing an image, wrong title, or truncated description. Debugging OpenGraph (`og:`) and Twitter Card meta tags requires pushing to production and using separate, clunky official validators for every platform.

## Solution
A premium Next.js web application that takes any URL, parses the live HTML to extract OpenGraph meta tags, and instantly generates pixel-perfect visual previews of how that link will look when shared across major social platforms.

## Target User
Frontend Developers, SEO Specialists, and Digital Marketers.

## Architecture
- **Framework**: Next.js 14 (App Router) + React + TypeScript.
- **Styling**: TailwindCSS for pixel-perfect card replication.
- **Backend API**: Next.js Route Handler (`/api/scrape`) using `cheerio` to fetch and parse the HTML of the target URL without CORS issues.
- **UI Components**: Skeleton loaders, realistic social media card layouts, and error handling for missing tags.

## MVP Scope
- Input field for URL.
- Backend scraper that gracefully handles standard URLs and extracts `og:title`, `og:description`, `og:image`, and `twitter:card` tags.
- UI displaying three distinct, realistic preview cards: Twitter, LinkedIn, and Discord.

## High-Quality Focus
- Extensive `README.md` with "How it Works" and "Demo" sections.
- Comprehensive error handling (e.g., if a site blocks scrapers, show a graceful fallback).
- Fully typed TypeScript codebase.
