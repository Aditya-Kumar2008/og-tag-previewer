import { describe, it, expect, vi } from 'vitest';
// We mock NextResponse to test pure logic without loading Next.js build-time modules in Vitest
import * as cheerio from 'cheerio';

// Refactoring the scrape logic into a separate, testable function
export async function scrapeLogic(targetUrl: string, fetchFn: any) {
  if (!targetUrl) {
    return { status: 400, data: { error: 'URL parameter is required' } };
  }

  try {
    const response = await fetchFn(targetUrl, {
      headers: {
        'User-Agent': 'og-tag-previewer-bot/1.0',
      },
    });

    if (!response.ok) {
      return { status: response.status, data: { error: `Failed to fetch URL: ${response.statusText}` } };
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const getMetaTag = (name: string) => {
      return (
        $(`meta[property="${name}"]`).attr('content') ||
        $(`meta[name="${name}"]`).attr('content') ||
        ''
      );
    };

    const ogTags = {
      title: getMetaTag('og:title') || $('title').text() || 'No Title Found',
      description: getMetaTag('og:description') || getMetaTag('description') || 'No description available.',
      image: getMetaTag('og:image') || getMetaTag('twitter:image') || '',
      url: getMetaTag('og:url') || targetUrl,
      siteName: getMetaTag('og:site_name') || new URL(targetUrl).hostname,
      twitterCard: getMetaTag('twitter:card') || 'summary_large_image',
    };

    return { status: 200, data: ogTags };
  } catch (error: any) {
    return { status: 500, data: { error: error.message || 'Failed to scrape URL' } };
  }
}

describe('scrapeLogic', () => {
  it('returns 400 if url is missing', async () => {
    const res = await scrapeLogic('', global.fetch);
    expect(res.status).toBe(400);
    expect(res.data.error).toBe('URL parameter is required');
  });

  it('scrapes OG tags successfully', async () => {
    const mockHtml = `
      <html>
        <head>
          <title>Test Page Title</title>
          <meta property="og:title" content="OG Title">
          <meta property="og:description" content="OG Description">
          <meta property="og:image" content="https://example.com/image.png">
          <meta name="twitter:card" content="summary_large_image">
        </head>
        <body></body>
      </html>
    `;

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => mockHtml
    } as any);

    const res = await scrapeLogic('https://example.com', mockFetch);
    
    expect(res.status).toBe(200);
    expect(res.data.title).toBe('OG Title');
    expect(res.data.description).toBe('OG Description');
    expect(res.data.image).toBe('https://example.com/image.png');
    expect(res.data.twitterCard).toBe('summary_large_image');
  });

  it('falls back to standard tags if OG is missing', async () => {
    const mockHtml = `
      <html>
        <head>
          <title>Standard Title</title>
          <meta name="description" content="Standard Description">
        </head>
      </html>
    `;

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => mockHtml
    } as any);

    const res = await scrapeLogic('https://example.com', mockFetch);
    
    expect(res.status).toBe(200);
    expect(res.data.title).toBe('Standard Title');
    expect(res.data.description).toBe('Standard Description');
  });

  it('handles fetch errors', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    } as any);

    const res = await scrapeLogic('https://example.com/404', mockFetch);
    
    expect(res.status).toBe(404);
    expect(res.data.error).toContain('Failed to fetch URL: Not Found');
  });
});
