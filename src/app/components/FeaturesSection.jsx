"use client";
import { useState } from "react";
import Image from "next/image";

function HighlightsList({ highlights }) {
  return (
    <div className="space-y-2">
      {highlights.map((item, idx) => (
        <div key={idx} className="flex items-start group">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1e293b] flex items-center justify-center mr-3 mt-0.5 group-hover:bg-[#7e8ff5] transition-colors duration-500">
            <span className="text-xs">{item.icon}</span>
          </div>
          <span className="text-left text-gray-200 group-hover:text-white transition-colors duration-500">{item.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function ServicesSection() {
  const [hovered, setHovered] = useState(null);

  const cards = [
    {
      title: "VIP Signals",
      description: "Get daily premium trading signals, team-reviewed strategies, and access to our expert community.",
      icon: "🎯",
      hoverContent: {
        title: "VIP Signals",
        highlights: [
          { icon: "📬", text: "Receive 4–8 signals daily (trading days)" },
          { icon: "📊", text: "Advanced chart analysis & premium tools" },
          { icon: "💬", text: "Private group chat for live insights" },
          { icon: "🤝", text: "Collaborative, experienced trader community" },
          { icon: "💸", text: "Pricing: $120/mo, $550/year, $1200 lifetime" },
          { icon: "🧠", text: "Team of 14 analysts, signals are team reviewed" }
        ]
      }
    },
    {
      title: "Prop Firm Passing",
      description: "Guaranteed pass, high-frequency prop firm evaluation—100% success or your money back.",
      icon: "🏆",
      hoverContent: {
        title: "Prop Firm Passing (10–30 Days)",
        highlights: [
          { icon: "⚡", text: "100% pass rate with HFT EAs" },
          { icon: "🔄", text: "Refund policy—zero risk to you" },
          { icon: "🌍", text: "Covers major prop firms: Nova, Infinity, Limitless, Pro Forex, Msolution, and more" },
          { icon: "🛠️", text: "Custom support for all HFT-friendly prop firms" },
          { icon: "💰", text: "Affordable all-inclusive fee" },
          { icon: "👨‍💻", text: "Full transparency, real-time updates" }
        ]
      }
    },
    {
      title: "Real Account Management",
      description: "AI-driven account management, advanced risk controls, and supervised trading for serious results.",
      icon: "📊",
      mobileImage: "/Mobile_Phones_OFM.png", // Replace with your mockup!
      hoverContent: {
        title: "Real Account Management",
        highlights: [
          { icon: "🔢", text: "Only 5 slots available" },
          { icon: "💰", text: "Minimum deposit $300 ($500+ recommended)" },
          { icon: "🤖", text: "AI software + expert trader oversight" },
          { icon: "🎯", text: "Manual trade placement, auto trail SL, profit hunting" },
          { icon: "🛡️", text: "No loss (tight SL 1:2), 3–5 trades/day" },
          { icon: "🔗", text: "Join via IB link; 50–50 profit share" },
          { icon: "📈", text: "Weekly 100% profit target" },
          { icon: "⚡", text: "Low latency premium server, proxy: $5/each" }
        ]
      }
    },
    {
      title: "Automated Trading Solutions",
      description: "AI-powered trading bots, expert advisors, indicators, and full automation for every style.",
      icon: "🤖",
      hoverContent: {
        title: "Automated Trading Solutions",
        highlights: [
          { icon: "📈", text: "Advanced market indicators" },
          { icon: "🧑‍💻", text: "Expert Advisors for MT4/MT5" },
          { icon: "💠", text: "MQL5 custom bots" },
          { icon: "🥇", text: "Gold, arbitrage, binary strategy bots" },
          { icon: "🧊", text: "Drawdown minimization, arbitrage EAs" },
          { icon: "⚡", text: "High-frequency trading EAs & full systems" }
        ]
      }
    },
    {
      title: "One to One Consultation",
      description: "Live personal trading sessions, real-time coaching, and strategy feedback by pros.",
      icon: "👤",
      hoverContent: {
        title: "One to One Consultation",
        highlights: [
          { icon: "📅", text: "Daily live trading sessions" },
          { icon: "💡", text: "Interactive, ask pros, live Q&A" },
          { icon: "🔍", text: "Pro-level insights, advanced risk management" },
          { icon: "⚙️", text: "Watch execution, learn hands-on" },
          { icon: "📬", text: "Personal feedback and direct support" }
        ]
      }
    }
  ];

  return (
    <section className="w-full py-16 px-6 md:px-16 bg-[#f9fafb]">
      <div className="flex flex-col justify-center items-center gap-2 py-8">
        <h4 className="w-fit mx-auto inline-block px-2 py-1 text-[12px] sm:text-md font-semibold mb-2 text-[#ffff] border border-[#0ab1fd] rounded-full backdrop-blur-md bg-[#111924]">
          Our Services
        </h4>
        <h2 className="text-[#111924] text-[35px] font-semibold">
          Unlock Global Trading Opportunities
        </h2>
        <p className="text-[#111924] text-lg text-center max-w-2xl">
          Wwalbot offers expert-driven, end-to-end trading solutions for traders at every level—scalpers, day traders, long-term investors, and automation enthusiasts.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-6 justify-center">
          {[0, 1].map(idx => (
            <div
              key={idx}
              className="bg-[#111924] rounded-xl p-5 text-center shadow-sm hover:shadow-lg transition-all duration-700 ease-in-out cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="relative min-h-[220px]">
                {/* Normal Content */}
                <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === idx ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                  <div className="text-4xl mb-2">{cards[idx].icon}</div>
                  <h3 className="font-bold text-lg mb-2 text-white">{cards[idx].title}</h3>
                  <p className="text-[#f9fafb] text-sm mb-3">{cards[idx].description}</p>
                  <button className="mt-2 bg-[#7e8ff5] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] transition-colors duration-500">
                    Learn More
                  </button>
                </div>
                {/* Hover Details */}
                <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="h-full flex flex-col">
                    <div className="flex items-center justify-center mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#7e8ff5] flex items-center justify-center mr-3">
                        <span className="text-2xl">{cards[idx].icon}</span>
                      </div>
                      <h3 className="font-bold text-lg text-white">{cards[idx].hoverContent.title}</h3>
                    </div>
                    <div className="text-[#f9fafb] text-sm flex-grow overflow-y-auto max-h-44 pr-2 scrollbar-thin scrollbar-thumb-[#7e8ff5] scrollbar-track-transparent">
                      <HighlightsList highlights={cards[idx].hoverContent.highlights} />
                    </div>
                    <button className="mt-3 bg-gradient-to-r from-[#7e8ff5] to-[#5a7fd8] text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-500 shadow-md">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CENTER CARD */}
        <div
          className="bg-gradient-to-br from-[#7e8ff5] to-[#5a7fd8] rounded-xl p-8 flex flex-col items-center justify-between text-center shadow-lg transform hover:scale-[1.02] transition-transform duration-700 ease-in-out"
          onMouseEnter={() => setHovered(2)}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="relative min-h-[220px] w-full">
            {/* Show image only when not hovered */}
            <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex flex-col justify-between items-center ${hovered === 2 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              <div className="text-5xl mb-2">{cards[2].icon}</div>
              <h3 className="font-bold text-lg mb-2 text-white">{cards[2].title}</h3>
              <p className="text-[#f9fafb] text-sm mb-4">{cards[2].description}</p>
              <Image
                className="w-full max-w-[200px] mx-auto mt-4 rounded-2xl shadow"
                src={cards[2].mobileImage}
                alt="Mobile Mockup"
                width={200}
                height={400}
                priority
              />
              <button className="mt-6 bg-[#111924] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#7e8ff5] transition-colors duration-500">
                Learn More
              </button>
            </div>
            {/* Hover Content - NO IMAGE */}
            <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <h3 className="font-bold text-lg text-white mb-2 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-[#111924] flex items-center justify-center mr-2 text-2xl">{cards[2].icon}</span>
                {cards[2].hoverContent.title}
              </h3>
              <div className="text-[#f9fafb] text-sm w-full flex-grow overflow-y-auto max-h-44 pr-2 scrollbar-thin scrollbar-thumb-[#7e8ff5] scrollbar-track-transparent">
                <HighlightsList highlights={cards[2].hoverContent.highlights} />
              </div>
              <button className="mt-3 bg-white text-[#111924] px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] hover:text-white transition">
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-6 justify-center">
          {[3, 4].map(idx => (
            <div
              key={idx}
              className="bg-[#111924] rounded-xl p-5 text-center shadow-sm hover:shadow-lg transition-all duration-700 ease-in-out cursor-pointer relative overflow-hidden transform hover:-translate-y-1"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="relative min-h-[220px]">
                <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === idx ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                  <div className="text-4xl mb-2">{cards[idx].icon}</div>
                  <h3 className="font-bold text-lg mb-2 text-white">{cards[idx].title}</h3>
                  <p className="text-[#f9fafb] text-sm mb-3">{cards[idx].description}</p>
                  <button className="mt-2 bg-[#7e8ff5] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] transition-colors duration-500">
                    Learn More
                  </button>
                </div>
                <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="h-full flex flex-col">
                    <div className="flex items-center justify-center mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#7e8ff5] flex items-center justify-center mr-3">
                        <span className="text-2xl">{cards[idx].icon}</span>
                      </div>
                      <h3 className="font-bold text-lg text-white">{cards[idx].hoverContent.title}</h3>
                    </div>
                    <div className="text-[#f9fafb] text-sm flex-grow overflow-y-auto max-h-44 pr-2 scrollbar-thin scrollbar-thumb-[#7e8ff5] scrollbar-track-transparent">
                      <HighlightsList highlights={cards[idx].hoverContent.highlights} />
                    </div>
                    <button className="mt-3 bg-gradient-to-r from-[#7e8ff5] to-[#5a7fd8] text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-500 shadow-md">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
