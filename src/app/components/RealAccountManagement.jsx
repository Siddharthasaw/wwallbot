"use client";
import Image from "next/image";

// Small check icon SVG as direct React component
function CheckIcon({ className = "" }) {
  return (
    <svg className={`w-5 h-5 text-[#3867fa] ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" stroke="#3867fa" strokeWidth="2"></circle>
      <path d="M8 12.25 11 15l5-5" stroke="#3867fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// DEFAULT EXPORT ONLY, no curly braces on import!
export default function RealAccountManagement() {
  return (
    <section className="w-full bg-[#fafcff] py-14 px-2 sm:py-24">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-12 px-2">

        {/* Left illustration */}
        <div className="flex-shrink-0 w-full md:w-1/2 flex items-center justify-center">
          {/* Replace with your actual image path */}
          <Image
            src="/your-image-path.jpg"
            alt="Account manager illustration"
            width={410}
            height={410}
            className="rounded-xl object-contain shadow-2xl bg-white"
          />
        </div>

        {/* Content Card */}
        <div className="flex-1 max-w-xl w-full bg-white rounded-2xl shadow-lg p-8 border border-[#e8eeff]">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3867fa] mb-2">
            Real Account Management
          </h2>
          <div className="flex flex-col gap-1 mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#234084]">
              <CheckIcon /> 5 Slots Available Only
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckIcon className="opacity-80" /> Min Deposit: $300
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <CheckIcon className="opacity-80" /> Recommended: $500 or More
            </div>
          </div>
          
          <p className="text-gray-800 text-sm mb-3">
            We use highly trained AI Software to manage all accounts together,
            including tokens, auto trail SL, and profit hunting.
          </p>
          
          <ul className="space-y-1 text-[15px] text-gray-800 mb-5 pl-4 list-disc">
            <li className="pl-1">Trades are placed manually by experts</li>
            <li className="pl-1">No Loss (Tight SL 1:2)</li>
            <li className="pl-1">3-5 Trades per day</li>
          </ul>
          
          <div className="font-semibold text-[#234084] mb-2">Conditions:</div>
          <ul className="space-y-0.5 text-[15px] text-gray-700 mb-8 pl-4 list-disc">
            <li className="pl-1">Join via our IB Link</li>
            <li className="pl-1">50-50% Profit Share</li>
            <li className="pl-1">Weekly 100% profit (target, not guaranteed)</li>
            <li className="pl-1">Low Latency Premium Server</li>
            <li className="pl-1">Dedicated Proxy: $5 Each</li>
          </ul>
          
          <button
            type="button"
            className="bg-[#3867fa] hover:bg-[#2742b7] text-white font-semibold rounded-full px-8 py-3 shadow-sm transition"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
