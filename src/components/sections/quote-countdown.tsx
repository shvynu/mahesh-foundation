"use client";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { useCountdown } from "@/hooks/use-countdown";
import event from "@/config/event.json";
import quotesData from "@/config/quotes.json";

const quotes = quotesData.quotes;

/** Quote of the Day (rotates by calendar day) + event countdown (config/event.json). */
export function QuoteCountdown() {
  const [q, setQ] = useState<(typeof quotes)[number] | null>(null);
  useEffect(() => {
    const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 864e5);
    setQ(quotes[day % quotes.length]);
  }, []);
  const left = useCountdown(event.date);
  const showCountdown = event.enabled && left && !left.done;

  return (
    <section className="section">
      <div className="container grid gap-8 lg:grid-cols-2">
        <figure className="relative rounded-3xl border border-border bg-card p-8 shadow-soft md:p-12" aria-live="polite">
          <Quote className="h-9 w-9 text-gold/70" aria-hidden />
          <p className="eyebrow mt-6">Quote of the day</p>
          {q && (
            <>
              <blockquote className={`text-2xl leading-snug md:text-3xl ${/[\u0900-\u097F]/.test(q.text) ? "font-hindi" : "font-display"}`}>“{q.text}”</blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">- {q.author}{"translation" in q && q.translation ? ` · ${q.translation}` : ""}</figcaption>
            </>
          )}
        </figure>

        {showCountdown && left && (
          <div className="relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white md:p-12">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,hsl(42_70%_62%/.25),transparent)]" />
            <div className="relative">
              <p className="eyebrow">Upcoming</p>
              <h2 className="text-2xl font-semibold md:text-3xl">{event.title}</h2>
              <p className="mt-2 text-white/70">{event.description}</p>
              <div role="timer" aria-label="Time remaining" className="mt-8 grid grid-cols-4 gap-3 text-center">
                {([["Days", left.days], ["Hours", left.hours], ["Minutes", left.minutes], ["Seconds", left.seconds]] as const).map(([label, n]) => (
                  <div key={label} className="rounded-2xl border border-white/15 bg-white/5 py-4">
                    <div className="font-display text-3xl tabular-nums md:text-5xl">{String(n).padStart(2, "0")}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-widest text-white/60">{label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-white/60">{event.location}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
