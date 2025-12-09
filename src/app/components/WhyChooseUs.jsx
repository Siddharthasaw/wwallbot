"use client";

const reasons = [
  {
    icon: "🧠",
    title: "14+ Expert Analysts",
    description: "Team-reviewed signals for maximum accuracy and reliability.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: "👥",
    title: "5000+ Happy Clients",
    description: "A growing global community of successful traders.",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: "🛡️",
    title: "24/7 Support",
    description: "Always here when you need us, around the clock.",
    color: "from-green-500 to-teal-600",
  },
  {
    icon: "🏆",
    title: "100% Pass Guarantee",
    description: "Prop firm success assured or your money back.",
    color: "from-orange-500 to-red-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full py-20 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h4 className="w-fit mx-auto inline-block px-4 py-1.5 text-[12px] sm:text-md font-semibold mb-4 text-[#ffff] border border-[#0ab1fd] rounded-full backdrop-blur-md bg-[#111924]">
            Why yoforex
          </h4>
          <h2 className="text-[#111924] text-3xl sm:text-4xl font-bold mb-4">
            Why Traders Choose Us
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We combine expertise, technology, and transparency to deliver unmatched trading solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center mb-4 shadow-lg`}>
                <span className="text-2xl">{reason.icon}</span>
              </div>
              
              {/* Content */}
              <h3 className="font-bold text-lg text-[#111924] mb-2 group-hover:text-[#4d63e3] transition-colors duration-300">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
