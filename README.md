# OpenGraph Tag Previewer

## Problem
When frontend developers and marketers share a link to their new landing page on Twitter, LinkedIn, or Discord, it often looks broken—missing an image, wrong title, or truncated description. Debugging OpenGraph (`og:`) and Twitter Card meta tags requires pushing to production and using separate, clunky official validators for every platform.

## Solution
A premium Next.js web application that takes any URL, parses the live HTML to extract OpenGraph meta tags, and instantly generates pixel-perfect visual previews of how that link will look when shared across major social platforms.

## Target User
Frontend Developers, SEO Specialists, and Digital Marketers.

## Setup Instructions

### Prerequisites
- Node.js 18+

### Installation & Usage
```bash
git clone https://github.com/Aditya-Kumar2008/og-tag-previewer.git
cd og-tag-previewer
npm install
npm run build
npm start
```
Navigate to `http://localhost:3000` to interact with the application.

## 🧠 How it Works
1. **The User** inputs a target URL.
2. **Next.js API Route (`/api/scrape`)** fetches the HTML of the target URL on the server-side, bypassing standard browser CORS limitations.
3. **Cheerio** parses the raw HTML, specifically targeting `<meta property="og:...">` tags and gracefully falling back to standard `<title>` and `<meta name="description">` tags.
4. **React Components** render exact visual replicas of Twitter's `summary_large_image` and LinkedIn's OpenGraph link cards using the extracted data.

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Scraping Engine**: Cheerio
- **Testing**: Vitest & React Testing Library