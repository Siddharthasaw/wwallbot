"use client";
import Image from "next/image";
import ForexPriceTicker from "./ForexPriceTicker";

const cards = [
  {
    tag: "Forex",
    title: "Trade Forex",
    description: "Access 50+ major, minor & exotic currency pairs",
    image: "/card1.png",
  },
  {
    tag: "Crypto",
    title: "Trade Crypto",
    description: "Trade top digital currencies with high liquidity",
    image: "/card2.png",
  },
  {
    tag: "Indices",
    title: "Trade Indices",
    description: "Control entire markets with global index trading",
    image: "/card3.png",
  },
  {
    tag: "Metals",
    title: "Trade Metals",
    description: "Trade Gold, Silver & commodities with deep liquidity",
    image: "/card1.png",
  },
];

const sliderCSS = `
@keyframes loopSlider {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}
`;

export default function AdvancedCarousel() {
  // Duplicate cards to make a perfect infinite loop
  const visibleCards = cards.length;
  const loopingCards = [...cards, ...cards];

  return (
    <section className="w-full bg-white py-8 select-none overflow-x-hidden relative flex flex-col items-center">
      <style>{sliderCSS}</style>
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

      <ForexPriceTicker />

      {/* Card Slider */}
      <div className="w-full max-w-[1600px] mx-auto overflow-hidden rounded-xl   ">
        <div className="relative flex items-center w-full h-[240px]">
          <div
            className={`flex gap-x-7 min-w-max animate-[loopSlider_14s_linear_infinite]`}
            style={{
              width: `${visibleCards * 2 * 270}px`, // 270 = avg card + gap width
            }}
          >
            {loopingCards.map((card, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[380px] h-[200px] bg-white rounded-2xl shadow-sm border border-[#eaf2fa] group hover:shadow-lg transition-all cursor-pointer p-5 mr-3"
                style={{ margin: 0 }}
              >
                <div className="flex justify-between items-center h-full ">
                  {/* Left Text */}
                  <div className="flex flex-col justify-center max-w-[60%] gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold shadow bg-[#e0e3e6] text-[#1c8dbe] w-max mb-2">
                      {card.tag}
                    </span>
                    <div className="font-extrabold text-lg text-[#111924] leading-tight">
                      {card.title}
                    </div>

                    <div className=" text-md text-[#111924] leading-tight">
                      {card.description}
                    </div>
                  </div>

                  {/* Right Image */}
                  <div className="flex justify-center items-center max-w-[40%]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={140}
                      height={120}
                      className="rounded-md object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
