"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const DOT_ROWS = 22;
const DOT_COLS = 44;

function distance(x1, y1, x2, y2) {
  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
}

export default function HeroSection() {
  const gridRef = useRef();
  const [ripple, setRipple] = useState({ x: -1, y: -1, t: 0 });
  const [showVideo, setShowVideo] = useState(false);

  const W = 1920;
  const H = 600;

  return (
    <section className="relative min-h-[580px] flex items-center justify-center overflow-hidden bg-[#f9fafb]">
      {/* Dot Grid */}
      <div
        className="absolute inset-0 w-full h-full z-0 select-none"
        ref={gridRef}
        onClick={e => {
          const rect = gridRef.current.getBoundingClientRect();
          setRipple({
            x: (e.clientX - rect.left) / rect.width,
            y: (e.clientY - rect.top) / rect.height,
            t: Date.now()
          });
        }}
        onMouseLeave={() => setRipple({ x: -1, y: -1, t: 0 })}
      >
        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} className="w-full h-full">
          {Array.from({ length: DOT_ROWS }).map((_, row) =>
            Array.from({ length: DOT_COLS }).map((_, col) => {
              const cx = (col + 0.5) * (W / DOT_COLS);
              const cy = (row + 0.5) * (H / DOT_ROWS);

              let scale = 1;
              let opacity = 0.70;
              if (ripple.x !== -1 && ripple.y !== -1 && ripple.t) {
                const px = ripple.x * W;
                const py = ripple.y * H;
                const d = distance(cx, cy, px, py);
                const elapsed = Math.min((Date.now() - ripple.t) / 1200, 1);
                const wave = Math.max(0, 1.2 - Math.abs(elapsed*850 - d) / 220);
                scale = 1 + 0.7 * wave;
                opacity = 0.19 - 0.14 * wave;
              }
              return (
                <motion.circle
                  key={row + '-' + col}
                  cx={cx}
                  cy={cy}
                  r="3.2"
                  fill="#4d63e3"
                  fillOpacity={opacity}
                  animate={{ scale }}
                  transition={{
                    type: "spring",
                    stiffness: 135,
                    damping: 15,
                    mass: 0.3
                  }}
                  style={{ transformOrigin: `${cx}px ${cy}px` }}
                />
              );
            })
          )}
        </svg>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/94 to-white/65 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto flex flex-col gap-3 px-4">
        <h2 className="w-fit mx-auto inline-block px-4 py-1.5 text-[14px] sm:text-md font-semibold mb-6 text-[#222] border border-[#4d63e3] rounded-full backdrop-blur-md bg-white/30">
          🚀 Your Partner in Global Trading Success
        </h2>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181818] mb-4 leading-tight">
          Transform Your Trading Journey with{" "}
          <span className="text-[#4d63e3] drop-shadow-[0_0_30px_#4d63e3]">
            Expert-Led Solutions
          </span>
        </h1>
        <p className="text-gray-700 text-lg sm:text-xl font-medium mb-8 max-w-3xl mx-auto">
          Access premium trading signals, AI-powered automation, prop firm passing, and personalized coaching — all designed to maximize your profits.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link 
            href="/contact"
            className="bg-[#4d63e3] border-2 border-[#4d63e3] text-white font-semibold rounded-lg py-4 px-8 shadow-lg hover:bg-[#111924] hover:border-[#111924] transition-all duration-300 cursor-pointer"
          >
            Get Started Today
          </Link>
          <button 
            type="button" 
            onClick={() => setShowVideo(true)}
            className="bg-[#111924] border-2 border-[#111924] text-white font-semibold rounded-lg py-4 px-8 shadow-lg hover:bg-[#4d63e3] hover:border-[#4d63e3] transition-all duration-300 cursor-pointer flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Watch Demo
          </button>
        </div>
        
        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>5000+ Active Traders</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>14 Expert Analysts</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-lg">✓</span>
            <span>100% Pass Guarantee</span>
          </div>
        </div>
      </div>

      {/* Floating CTA badge */}
      <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30">
        <div className="bg-[#111924] border border-white-200 text-white font-semibold py-2 px-4 rounded-l-full shadow rotate-90">
          Trade live & win big prizes
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setShowVideo(false)}>
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button 
              className="absolute -top-10 right-0 text-white text-xl hover:text-gray-300 transition"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/FmeH53G8hT8?autoplay=1" 
                title="yoforex - Trading Solutions Overview" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}