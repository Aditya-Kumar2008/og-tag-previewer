import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');

  if (!targetUrl) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 });
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'og-tag-previewer-bot/1.0',
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: `Failed to fetch URL: ${response.statusText}` }, { status: response.status });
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

    return NextResponse.json(ogTags);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to scrape URL' }, { status: 500 });
  }
}
