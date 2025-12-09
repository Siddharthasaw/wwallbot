"use client";
import Image from "next/image";

const features = [
  {
    label: "High-Quality Courses",
    desc: "Curated selection of top-tier trading courses from renowned influencers and experts. Only proven, trusted resources included.",
  },
  {
    label: "Popular Influencers",
    desc: "Courses sourced from YouTube, Instagram, Facebook, Telegram, and top social channels. Learn proven strategies from the best voices online.",
  },
  {
    label: "Comprehensive Collection",
    desc: "Our extensive library covers every topic: from beginner basics to pro-level risk management and advanced strategy.",
  },
  {
    label: "Fully Paid Access",
    desc: "Access to all premium content—no annoying upsells or hidden paywalls. Get the full value for your investment.",
  },
];

function FeatureCard({ label, desc, index }) {
  const colors = [
    "from-blue-500 to-indigo-600",
    "from-purple-500 to-indigo-600",
    "from-cyan-500 to-blue-600",
    "from-violet-500 to-purple-600",
  ];

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-100 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-br ${colors[index]} opacity-10`}></div>
      
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colors[index]} flex items-center justify-center mb-4 shadow-md`}>
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      
      <h3 className="font-bold text-lg text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">{label}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
      
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}

const TradingCoursesSection = () => {
  return (
    <section className="w-full bg-white py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#4761ff]/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#6b7fff]/10 blur-3xl"></div>
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-2 mb-12">
          <h4 className="w-fit mx-auto inline-block px-4 py-1.5 text-[12px] sm:text-md font-semibold mb-2 text-[#ffff] border border-[#0ab1fd] rounded-full backdrop-blur-md bg-[#111924]">
            Premium Education
          </h4>
          <h2 className="text-[#111924] text-3xl sm:text-[35px] font-semibold text-center">
            Master the Markets with World-Class Training
          </h2>
          <p className="text-[#555] text-lg text-center max-w-2xl">
            Learn from top influencers and trading experts. Access a curated library of courses covering everything from beginner basics to advanced strategies.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Illustration */}
          <div className="flex justify-center items-center relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4761ff]/10 to-[#6b7fff]/10 rounded-2xl blur-xl"></div>
            <Image
              src="/Trading-coureses.png"
              alt="Trading education illustration"
              width={760}
              height={420}
              className="w-full h-auto max-w-[690px] rounded-2xl shadow-2xl border border-[#e2e9fb] relative z-10"
              priority
            />
          </div>

          {/* Features Grid */}
          <div className="order-1 lg:order-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <FeatureCard key={index} label={feature.label} desc={feature.desc} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TradingCoursesSection;