"use client";
import Image from "next/image";

const TRUSTPILOT_LOGO = "https://cdn.trustpilot.net/brand-assets/4.3.0/logo-white.svg";
const STARS = [
  "/star-green.svg","/star-green.svg","/star-green.svg","/star-green.svg","/star-gray.svg"
];

const trustpilotReviews = [
  {
    name: "ABhishek",
    avatarColor: "#FF6300",
    location: "IN",
    date: "Oct 7, 2025",
    stars: 4,
    title: "I have been taking services from...",
    text: "I have been taking services from yoforex for 6 months. It's not like they always give me profi, sometime there are losses too, but their team manages to bring my account back into profit. They do good work.",
    info: ["March 8, 2025", "Unprompted review"],
  },
  {
    name: "Puspal Paul",
    avatarColor: "#4DBC6B",
    location: "IN",
    date: "Oct 7, 2025",
    stars: 4,
    title: "Thanking Note",
    text: "I am a constant user of services given by Yoforex. I am satisfied by their recommended signals and tutorials. I am getting positive TP hits after learning from their trade signal tutorials. Thanks to the team for providing such affordable services.",
    info: ["September 15, 2025", "Unprompted review"],
  },
  {
    name: "Abhishek Kumar",
    avatarColor: "#F5A623",
    location: "IN",
    date: "Sep 27, 2025",
    stars: 3,
    title: "I am customer of YoForex since 1 years",
    text: "I am customer of YoForex since 1 years, trust me their service is too good, I give them my account for account management, and boom i got literally 200% profit, Thanks to YoForex team.",
    info: ["September 28, 2024", "Unprompted review"],
  },
  {
    name: "ammy",
    avatarColor: "#50B48A",
    location: "IN",
    date: "Sep 27, 2025",
    stars: 3,
    title: "The company is good and also profitable...",
    text: "The company is good and also profitable but sometimes without any information provide trade but moreover they are good and profitable as well.",
    info: ["August 24, 2025", "Unprompted review"],
  },
  {
    name: "Scot Eller",
    avatarColor: "#F35C7A",
    location: "IN",
    date: "Sep 25, 2025",
    stars: 4,
    title: "They are good but some times they...",
    text: "They are good but some times they execute Trade without informing. But they give me profit.",
    info: ["August 29, 2025", "Unprompted review"],
  },
  // you can add more reviews below, here is a custom one as requested:
  {
    name: "Sarah Thomas",
    avatarColor: "#456AAF",
    location: "UK",
    date: "Aug 15, 2025",
    stars: 5,
    title: "Absolutely Reliable Service",
    text: "Yoforex exceeded my expectations – great support, honest communication, consistent performance. Have recommended to three friends already.",
    info: ["August 15, 2025", "Unprompted review"],
  }
];

function StarRow({ stars }) {
  return (
    <div className="flex gap-0.5 my-1">
      {Array.from({length: 5}).map((_, idx) => (
        <svg
          key={idx}
          className={`w-5 h-5`}
          fill="none"
          stroke="none"
          viewBox="0 0 20 20"
        >
          <polygon
            points="10,2 12.4,7.1 18,7.3 13.3,11.2 14.8,17 10,13.9 5.2,17 6.7,11.2 2,7.3 7.6,7.1"
            fill={idx < stars ? "#23d300" : "#ececec"}
          />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ name, avatarColor, title, text, stars, date, location, info }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-2 min-w-[320px] hover:shadow-xl transition relative group ">
      {/* Top row: Avatar, Username, Date */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm"
          style={{ background: avatarColor || "#222" }}>
          {name[0]}
        </div>
        <div>
          <div className="font-bold text-[15px] text-[#212446] leading-tight">{name}</div>
          <div className="text-xs text-gray-400">{location} · 1 review</div>
        </div>
        <div className="ms-auto text-xs text-gray-500">{date}</div>
      </div>
      <div className="flex gap-1 my-1"><StarRow stars={stars} /></div>
      <div className="font-semibold text-base text-[#313237] mt-1">{title}</div>
      <div className="text-[15px] text-[#444] leading-snug mb-1">{text}</div>
      {/* Info badge bar */}
      <div className="flex gap-2 mt-2 flex-wrap">
        {info && info.map((b,i)=>(
          <span key={i} className="inline-block bg-gray-100 px-3 py-0.5 text-xs rounded-md text-gray-600 font-medium border border-gray-200">{b}</span>
        ))}
      </div>
      {/* Bottom bar: action icons (visual only) */}
    
    </div>
  );
}

export default function ReviewSection() {
  return (
    <section className="w-full py-20 bg-[#f9fafb] px-2 border-b border-gray-200">
      <div className="max-w-7xl mx-auto mb-8 text-center">
        <div className="flex flex-col sm:flex-row gap-2 items-center justify-center mb-1 bg-[#111924] w-fit mx-auto inline-block rounded-full border   ">
          <span className="inline-flex  rounded px-2 py-1">
            <img src={TRUSTPILOT_LOGO} alt="Trustpilot" className="h-5 w-auto" />
          </span>
          <span className="text-sm font-semibold px-2  text-[#fff] sm:ml-2">Trustpilot Reviews</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#212446]">What Our Clients Are Saying</h2>
        <p className="text-gray-600 text-lg max-w-lg mx-auto">Real reviews from our clients – honest, detailed, and verified by the Trustpilot platform.</p>
      </div>
      {/* Card grid: 3 cols desktop, 1 mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 px-2 max-w-[1500px] mx-auto">
        {trustpilotReviews.map((item, i) => (
          <ReviewCard key={i} {...item} />
        ))}
      </div>
    </section>
  );
}
