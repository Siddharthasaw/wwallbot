"use client";

const features = [
  {
    icon: (
      // Trust: Scroll/Certificate Icon
      <svg className="w-14 h-14 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 28 28">
        <rect x="5" y="3" width="18" height="22" rx="4" fill="#f0f7ff" />
        <path d="M9 9h10M9 13h7M9 17h10" stroke="#397af9" strokeWidth="2.2" strokeLinecap="round"/>
        <circle cx="19" cy="21" r="2.5" fill="#397af9" />
        <path d="M20.2 22.8a2 2 0 11-2.8-2.8" stroke="#397af9" strokeWidth="2.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Trust",
    description: "Wwalbot is licensed and regulated by the NFA & CFTC, so you can trade with confidence.",
  },
  {
    icon: (
      // Protection: Shield/Check Icon
      <svg className="w-14 h-14 text-violet-500" fill="none" viewBox="0 0 28 28">
        <path d="M14 3l9 3v7c0 6.2-4.2 11.5-9 13-4.8-1.5-9-6.8-9-13V6l9-3z" fill="#ede6ff"/>
        <path d="M14 3l9 3v7c0 6.2-4.2 11.5-9 13-4.8-1.5-9-6.8-9-13V6l9-3z" stroke="#835ff2" strokeWidth="2.2"/>
        <path d="M11.5 16.5l3-3 3.5 3.5" stroke="#835ff2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Protection",
    description: (
      <>
        Your funds are protected and held in segregation under CFTC&nbsp;
        <a className="text-blue-500 underline" target="_blank" href="https://www.cftc.gov/LawRegulation/FederalRegister/proposedrules/2011-28818a.html">
          rule 1.20
        </a>
        .
      </>
    ),
  },
  {
    icon: (
      // Privacy: Lock/Shield Icon
      <svg className="w-14 h-14 text-[#397af9]" fill="none" viewBox="0 0 28 28">
        <rect x="8" y="13" width="12" height="7" rx="2.5" fill="#e7f4ff"/>
        <rect x="9.5" y="14.5" width="9" height="4" rx="2" stroke="#397af9" strokeWidth="2.2"/>
        <path d="M14 15v-3a3 3 0 116 0v3" stroke="#397af9" strokeWidth="2.2" />
        <circle cx="14" cy="17.5" r="0.75" fill="#397af9"/>
      </svg>
    ),
    title: "Privacy",
    description: "We never share your private data without your clear permission.",
  },
];

export default function PeaceOfMindSection() {
  return (
    <section className="w-full py-20 px-4 bg-[#ffff]">
      <div className="max-w-5xl mx-auto flex flex-col">
        <h4
        className="w-fit mx-auto inline-block px-2 py-0.5 text-[12px] sm:text-md font-semibold mb-2
  text-[#ffff] border border-[#0ab1fd] rounded-full
  backdrop-blur-md bg-[#2b8ebb]"
      >
        Our Comitment To You
      </h4>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 tracking-tight text-[#111924]">
          Trade with <span className="text-[#2b8ebb]">Peace of Mind</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-12 px-4">
          {features.map((feat, i) => (
            <div key={feat.title} className="flex flex-col items-center text-center" style={{minWidth: 210}}>
              <div className="rounded-full bg-blue-50 mb-6 flex items-center justify-center shadow-lg">
                {feat.icon}
              </div>
              <div className="text-xl font-bold mb-3 text-blue-900">{feat.title}</div>
              <div className="text-base text-gray-700 max-w-xs">{feat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
