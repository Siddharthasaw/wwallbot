"use client";

export default function FeaturesSection() {
  const features = [
    {
      title: "Activity Tracking",
      description: "Monitor steps, workouts, and calories seamlessly.",
      icon: "📊", // Replace with actual icon
    },
    {
      title: "Goal Setting",
      description: "Set personalized fitness goals and crush them.",
      icon: "🎯",
    },
    {
      title: "Insights & Analytics",
      description: "Get actionable data to improve your performance.",
      icon: "📈",
    },
    {
      title: "Sync & Share",
      description:
        "Connect with devices and share progress effortlessly.",
      icon: "🔗",
    },
  ];

  return (
    <section className="w-full py-16 px-6 md:px-16 bg-[#f9fafb]">
        <div className="flex flex-col justify-center items-center gap-2 py-8 ">

            <h4
        className="w-fit mx-auto inline-block px-2 py-1 text-[12px] sm:text-md font-semibold mb-2
  text-[#ffff] border border-[#0ab1fd] rounded-full
  backdrop-blur-md bg-[#111924]"
      >
        Choose Your Asset
      </h4>
      <h2 className="text-[#111924] text-[35px] font-semibold">
        {" "}
        Unlock Global Opportunities
      </h2>
      <p className="text-[#111924] text-lg">
        At Wwalbot, we offer a diverse portfolio of asset classes designed for
        beginners, scalpers, day traders, and long-term investors.
      </p>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        
        {/* Left Column */}
        <div className="flex flex-col gap-6 justify-center ">
          {features.slice(0, 2).map((item, index) => (
            <div
              key={index}
              className="bg-[#111924] rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
              <p className="text-[#f9fafb] text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Center Card */}
        <div className="bg-[#7e8ff5] rounded-xl p-8 flex flex-col items-center justify-between text-center shadow-md">
          <h3 className="font-bold text-xl mb-3">Custom Workouts</h3>
          <p className="text-[#f9fafb] text-sm mb-6">
            Stay on top of your fitness routine with precise and seamless activity
            tracking to keep you motivated and informed.
          </p>
          <img
            src="/Mobile_Phones_OFM.png" // Replace with your actual image
            alt="Phone Mockup"
            className="w-full max-w-[280px] mx-auto"
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6 justify-center  ">
          {features.slice(2, 4).map((item, index) => (
            <div
              key={index}
              className="bg-[#111924] rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
             <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
              <p className="text-[#f9fafb] text-sm " >{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
