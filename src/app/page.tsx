"use client";

import { useState } from "react";
import { Search, Loader2, AlertCircle } from "lucide-react";
import { TwitterCard } from "@/components/TwitterCard";
import { LinkedInCard } from "@/components/LinkedInCard";

interface OgData {
  title: string;
  description: string;
  image: string;
  url: string;
  siteName: string;
  twitterCard: string;
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<OgData | null>(null);

  const handleScrape = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    // Basic URL validation
    let validUrl = url;
    if (!validUrl.startsWith('http://') && !validUrl.startsWith('https://')) {
      validUrl = 'https://' + validUrl;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(`/api/scrape?url=${encodeURIComponent(validUrl)}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to fetch data");
      }

      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto p-6 md:p-12 space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          OpenGraph Previewer
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          See exactly how your links will look when shared on Twitter, LinkedIn, and Discord.
        </p>
      </header>

      <form onSubmit={handleScrape} className="max-w-2xl mx-auto relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="https://example.com"
          className="w-full pl-12 pr-32 py-4 rounded-2xl border border-slate-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg transition"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !url}
          className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl font-medium transition disabled:opacity-50 flex items-center justify-center min-w-[100px]"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Preview"}
        </button>
      </form>

      {error && (
        <div className="max-w-2xl mx-auto bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-2">Twitter Preview</h2>
            <TwitterCard
              title={data.title}
              description={data.description}
              image={data.image}
              domain={data.siteName || new URL(data.url).hostname}
              cardType={data.twitterCard}
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-2">LinkedIn Preview</h2>
            <LinkedInCard
              title={data.title}
              image={data.image}
              domain={new URL(data.url).hostname}
            />
          </div>
          
          <div className="col-span-1 lg:col-span-2 bg-slate-900 rounded-2xl p-6 text-white overflow-hidden shadow-lg mt-8">
             <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="text-blue-400">{'<'}</span> Extracted Meta Tags <span className="text-blue-400">{'/>'}</span></h2>
             <pre className="text-sm font-mono overflow-x-auto text-slate-300">
               <span className="text-pink-400">og:title</span>        = "{data.title}"<br/>
               <span className="text-pink-400">og:description</span>  = "{data.description}"<br/>
               <span className="text-pink-400">og:image</span>        = "{data.image}"<br/>
               <span className="text-pink-400">twitter:card</span>    = "{data.twitterCard}"
             </pre>
          </div>
        </div>
      )}
    </main>
  );
}
