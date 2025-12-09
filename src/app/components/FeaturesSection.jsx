"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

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
      description: "Join our exclusive VIP community with 4-8 daily signals, team-reviewed strategies from 14 expert analysts, and real-time market insights.",
      icon: "🎯",
      link: "/services/vip-signals",
      hoverContent: {
        title: "VIP Signals",
        highlights: [
          { icon: "📬", text: "4–8 premium signals daily (trading days)" },
          { icon: "📊", text: "Advanced chart analysis & premium tools" },
          { icon: "💬", text: "Private group chat for live insights" },
          { icon: "🤝", text: "Collaborative, experienced trader community" },
          { icon: "💸", text: "Flexible pricing: monthly, yearly, lifetime" },
          { icon: "🧠", text: "Team of 14 analysts, signals reviewed" }
        ]
      }
    },
    {
      title: "Prop Firm Passing",
      description: "100% pass guarantee with our HFT Expert Advisors. Full refund if unsuccessful — zero risk for you.",
      icon: "🏆",
      link: "/services/prop-firm-passing",
      hoverContent: {
        title: "Prop Firm Passing (10–30 Days)",
        highlights: [
          { icon: "⚡", text: "100% pass rate with HFT EAs" },
          { icon: "🔄", text: "Full refund policy—zero risk to you" },
          { icon: "🌍", text: "Covers: Nova, Infinity, Limitless, Pro Forex, Msolution" },
          { icon: "🛠️", text: "Custom support for all HFT-friendly firms" },
          { icon: "💰", text: "Affordable all-inclusive pricing" },
          { icon: "👨‍💻", text: "Full transparency, real-time updates" }
        ]
      }
    },
    {
      title: "Real Account Management",
      description: "Let our AI + expert traders manage your account with strict risk controls, targeting consistent weekly profits.",
      icon: "📊",
      mobileImage: "/Mobile_Phones_OFM.png",
      link: "/services/real-account-management",
      hoverContent: {
        title: "Real Account Management",
        highlights: [
          { icon: "🔢", text: "Limited slots available for quality service" },
          { icon: "💰", text: "Flexible minimum deposit requirements" },
          { icon: "🤖", text: "AI software + expert trader oversight" },
          { icon: "🎯", text: "Manual trade placement, auto trail SL" },
          { icon: "🛡️", text: "Strict risk management, 3–5 trades/day" },
          { icon: "📈", text: "Competitive profit-sharing model" }
        ]
      }
    },
    {
      title: "Automated Trading Solutions",
      description: "Cutting-edge MQL5 bots, Expert Advisors, HFT systems, and custom indicators for MT4/MT5.",
      icon: "🤖",
      link: "/services/automated-trading",
      hoverContent: {
        title: "Automated Trading Solutions",
        highlights: [
          { icon: "📈", text: "Advanced market indicators" },
          { icon: "🧑‍💻", text: "Expert Advisors for MT4/MT5" },
          { icon: "💠", text: "Custom MQL5 bot development" },
          { icon: "🥇", text: "Gold, arbitrage, binary strategy bots" },
          { icon: "🧊", text: "Drawdown minimization systems" },
          { icon: "⚡", text: "High-frequency trading EAs" }
        ]
      }
    },
    {
      title: "One-to-One Consultation",
      description: "Daily live sessions with pro traders, personalized feedback, and exclusive Q&A to elevate your skills.",
      icon: "👤",
      link: "/services/one-to-one-consultation",
      hoverContent: {
        title: "One-to-One Consultation",
        highlights: [
          { icon: "📅", text: "Daily live trading sessions" },
          { icon: "💡", text: "Interactive Q&A with pros" },
          { icon: "🔍", text: "Pro-level insights, risk management" },
          { icon: "⚙️", text: "Watch execution, learn hands-on" },
          { icon: "📬", text: "Personal feedback and direct support" }
        ]
      }
    }
  ];

  return (
    <section className="w-full py-16 px-6 md:px-16 bg-[#f9fafb]">
      <div className="flex flex-col justify-center items-center gap-2 py-8">
        <h4 className="w-fit mx-auto inline-block px-4 py-1.5 text-[12px] sm:text-md font-semibold mb-2 text-[#ffff] border border-[#0ab1fd] rounded-full backdrop-blur-md bg-[#111924]">
          Our Services
        </h4>
        <h2 className="text-[#111924] text-3xl sm:text-[35px] font-semibold text-center">
          Unlock Global Trading Opportunities
        </h2>
        <p className="text-[#555] text-lg text-center max-w-2xl">
          Expert-driven, end-to-end trading solutions for traders at every level — scalpers, day traders, long-term investors, and automation enthusiasts.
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
                  <Link href={cards[idx].link} className="mt-2 inline-block bg-[#7e8ff5] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] transition-colors duration-500">
                    Learn More
                  </Link>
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
                    <Link href={cards[idx].link} className="mt-3 inline-block bg-gradient-to-r from-[#7e8ff5] to-[#5a7fd8] text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-500 shadow-md">
                      Learn More
                    </Link>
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
              <Link href={cards[2].link} className="mt-6 inline-block bg-[#111924] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#7e8ff5] transition-colors duration-500">
                Learn More
              </Link>
            </div>
            {/* Hover Content */}
            <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${hovered === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
              <h3 className="font-bold text-lg text-white mb-2 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-[#111924] flex items-center justify-center mr-2 text-2xl">{cards[2].icon}</span>
                {cards[2].hoverContent.title}
              </h3>
              <div className="text-[#f9fafb] text-sm w-full flex-grow overflow-y-auto max-h-44 pr-2 scrollbar-thin scrollbar-thumb-[#7e8ff5] scrollbar-track-transparent">
                <HighlightsList highlights={cards[2].hoverContent.highlights} />
              </div>
              <Link href={cards[2].link} className="mt-3 inline-block bg-white text-[#111924] px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] hover:text-white transition">
                Learn More
              </Link>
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
                  <Link href={cards[idx].link} className="mt-2 inline-block bg-[#7e8ff5] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#5a7fd8] transition-colors duration-500">
                    Learn More
                  </Link>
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
                    <Link href={cards[idx].link} className="mt-3 inline-block bg-gradient-to-r from-[#7e8ff5] to-[#5a7fd8] text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-500 shadow-md">
                      Learn More
                    </Link>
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
