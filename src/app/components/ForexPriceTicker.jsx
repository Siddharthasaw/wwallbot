"use client";

import React, { useEffect, useRef, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

// Do NOT declare "type Rate" in JSX

function formatValue(v) {
  if (!isFinite(v)) return "-";
  return v.toFixed(v > 10 ? 2 : 4);
}

export default function ForexPriceTicker() {
  // Use plain array (no :Rate[] typing)
  const initial = [
    { pair: "EUR/USD", value: 1.1655, change: 0.32 },
    { pair: "GBP/USD", value: 1.3410, change: 0.18 },
    { pair: "USD/JPY", value: 149.82, change: -0.15 },
    { pair: "AUD/USD", value: 0.6488, change: 0.05 },
    { pair: "USD/CAD", value: 1.3650, change: -0.08 },
    { pair: "USD/CHF", value: 0.9015, change: 0.12 },
    { pair: "NZD/USD", value: 0.5920, change: 0.03 },
    { pair: "XAU/USD", value: 2350.55, change: 0.45 },
  ];

  const [rates, setRates] = useState(initial);
  const tickerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setRates((prev) =>
        prev.map((r) => {
          const delta = (Math.random() - 0.5) * (r.value > 100 ? 0.5 : 0.0005);
          const next = +(r.value + delta).toFixed(r.value > 100 ? 2 : 4);
          if (!isFinite(next)) return r;
          const change = +(((next - r.value) / r.value) * 100).toFixed(2);
          return { ...r, value: next, change };
        })
      );
    }, 1500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    const onEnter = () => (el.style.animationPlayState = "paused");
    const onLeave = () => (el.style.animationPlayState = "running");
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const items = [...rates, ...rates, ...rates];

  return (
    <section className="py-12 sm:py-10 md:py-10 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative overflow-hidden group mask-gradient">
          <div ref={tickerRef} className="flex whitespace-nowrap animate-marquee">
            {items.map((r, i) => (
              <div
                key={r.pair + "-" + i}
                className="flex items-center mx-2 sm:mx-4 text-black"
              >
                <div className="flex items-center p-3 sm:p-3 rounded-lg  bg-card/50  min-w-[200px] sm:min-w-[260px] shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/50">
                  <div className="flex-grow ">
                    <div className="text-sm sm:text-lg font-bold text-[#2b8ebb] ">
                      {r.pair}
                    </div>
                    <div className="text-base sm:text-xl font-mono text-muted-foreground transition-colors duration-300">
                      {formatValue(r.value)}
                    </div>
                  </div>
                  <div
                    className={`flex items-center text-sm sm:text-lg font-semibold ${
                      r.change >= 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {r.change >= 0 ? (
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                    )}
                    {Math.abs(r.change)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 80s linear infinite;
        }
        .mask-gradient {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
}
