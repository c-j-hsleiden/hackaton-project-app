"use client";

import { useEffect, useState } from "react";

type Tab = "cat" | "quote";

const tabs: Array<{ id: Tab; label: string; helper: string }> = [
  { id: "cat", label: "Katten-GIF", helper: "Een random glimlachmaker" },
  { id: "quote", label: "Motiverende quote", helper: "Een rustige reminder" },
];

export default function OntspanningPage() {
  const [activeTab, setActiveTab] = useState<Tab>("cat");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [catGifUrl, setCatGifUrl] = useState<string | null>(null);
  const [quote, setQuote] = useState<{ text: string; author: string } | null>(
    null
  );

  const fetchContent = async (tab: Tab) => {
    setLoading(true);
    setError(null);

    try {
      if (tab === "cat") {
        setCatGifUrl(`https://cataas.com/cat/gif?timestamp=${Date.now()}`);
        setQuote(null);
      } else {
        const apiKey = process.env.NEXT_PUBLIC_API_NINJAS_KEY;
        if (!apiKey) throw new Error("API key ontbreekt");

        const response = await fetch(
          "https://api.api-ninjas.com/v2/randomquotes?category=happiness",
          {
            headers: {
              "X-Api-Key": apiKey,
            },
          }
        );
        if (!response.ok) throw new Error("Quote request failed");

        const data = (await response.json()) as Array<{
          quote: string;
          author: string;
        }>;
        const first = data?.[0];
        if (!first?.quote) throw new Error("Quote payload missing");

        setQuote({ text: first.quote, author: first.author || "Onbekend" });
        setCatGifUrl(null);
      }
    } catch (apiError) {
      console.error(apiError);
      setError("Er ging iets mis bij het ophalen. Probeer het opnieuw.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchContent("cat");
  }, []);

  const handleTabClick = (tab: Tab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    void fetchContent(tab);
  };

  return (
    <div className="glass-panel space-y-6 p-6 text-slate-50">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-pink-200">
          Micro breaks
        </p>
        <h1 className="text-3xl font-bold text-blue-50">Ontspanning</h1>
        <p className="text-blue-100">
          Kies een mini-break: een vrolijke kat of een motivatiequote.
        </p>
      </header>

      <nav className="overflow-hidden rounded-full border border-pink-400/30 bg-blue-950/60 p-1 text-sm font-semibold uppercase tracking-wide">
        <ul className="flex divide-x divide-blue-500/30">
          {tabs.map((tab) => (
            <li key={tab.id} className="flex-1">
              <button
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className={`flex w-full flex-col items-center justify-center gap-0.5 rounded-full px-4 py-3 transition ${
                  activeTab === tab.id
                    ? "bg-pink-400 text-blue-950 shadow-[0_12px_30px_rgba(255,122,180,0.35)]"
                    : "text-blue-100 hover:text-pink-100"
                }`}
              >
                {tab.label}
                <span className="text-[10px] uppercase tracking-widest opacity-70">
                  {tab.helper}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <section className="rounded-2xl border border-pink-400/30 bg-blue-950/50 p-6">
        {error ? (
          <p className="text-sm text-pink-200">{error}</p>
        ) : loading ? (
          <p className="text-sm text-blue-200">Even geduld, wordt geladen…</p>
        ) : activeTab === "cat" && catGifUrl ? (
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-blue-50">
              Random katten-GIF
            </h2>
            <p className="text-sm text-blue-100">
              Laat deze pluizige vriend je eraan herinneren om te glimlachen.
            </p>
            <div className="flex items-center justify-center rounded-lg border border-pink-400/30 bg-blue-950/60 p-4">
              <img
                src={catGifUrl}
                alt="Spelende kat"
                className="max-h-80 w-full object-contain"
              />
            </div>
          </div>
        ) : activeTab === "quote" && quote ? (
          <blockquote className="space-y-4">
            <p className="text-xl font-semibold text-pink-200">
              “{quote.text}”
            </p>
            <cite className="text-sm uppercase tracking-wide text-blue-200">
              — {quote.author}
            </cite>
          </blockquote>
        ) : (
          <p className="text-sm text-blue-200">
            Kies een tabblad om je ontspanningsmoment te starten.
          </p>
        )}
      </section>

      <div className="text-right">
        <button
          type="button"
          onClick={() => fetchContent(activeTab)}
          className="focus-outline rounded-full border border-pink-400/50 px-5 py-2 text-sm font-semibold text-pink-100 transition hover:bg-pink-400 hover:text-blue-950 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Vernieuwen..." : "Vernieuw inhoud"}
        </button>
      </div>
    </div>
  );
}
