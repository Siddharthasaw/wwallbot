"use client";
import { useState } from "react";

const faqs = [
  {
    question: "What is YoForex?",
    answer:
      "YoForex is a trading platform that provides a range of Forex trading tools and services, including Expert Advisors (EAs), indicators, and other resources. It features automated trading solutions to help optimize strategies and manage trades effectively.",
  },
  {
    question: "How can I access YoForex tools and services?",
    answer:
      "You can access YoForex tools and services directly through their official website. The platform also provides a demo account so users can test tools and strategies before moving to a live account.",
  },
  {
    question: "What types of trading tools are available on YoForex?",
    answer:
      "YoForex offers Expert Advisors (EAs), custom indicators, real-time signals, and automated trading systems, supporting various trading strategies from scalping to long-term investing.",
  },
  {
    question: "Are there user guides or tutorials available?",
    answer:
      "Yes, YoForex provides detailed user guides and tutorials for installing, configuring, and using their trading tools. These are available on their website’s resource section.",
  },
  {
    question: "How can I contact YoForex support?",
    answer:
      "You can contact YoForex support via email, live chat, or their website’s contact form. Support is available for all questions and issues related to their offerings.",
  },
  // Feel free to add or group questions as needed!
];

function IconPlus({ open }) {
  return (
    <svg
      className={`w-5 h-5 ml-2 transform transition-transform ${open ? "rotate-45" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );
}

 const  FaqSection = ()=> {
  const [active, setActive] = useState(null);

  return (
    <section className="w-full  mx-auto px-4 py-16 bg-white flex flex-col items-center ">
      <div className="text-center mb-10 ">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#1a223f] mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 text-lg">
          Get fast answers about YoForex trading tools, accounts, and support.
        </p>
      </div>
      <div className="flex flex-col gap-5 max-w-3xl w-full  ">
        {faqs.map((item, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-md transition">
            <button
              className="flex items-center justify-between w-full px-5 py-4 text-left focus:outline-none"
              onClick={() => setActive(active === idx ? null : idx)}
            >
              <span className="text-lg font-semibold text-[#1a223f]">{item.question}</span>
              <IconPlus open={active === idx} />
            </button>
            <div
              className={`px-5 pb-4 pt-0 text-gray-700 transition-all duration-300 text-base ${
                active === idx ? "block" : "hidden"
              }`}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FaqSection;
