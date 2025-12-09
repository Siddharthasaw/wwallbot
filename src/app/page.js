
import HeroSection from "./components/HeroSection";
import AdvancedCarousel from "./components/AdvancedCarousel";
import PowerfulPlatformSection from "./components/PeaceOfMindSection";
import FeaturesSection from "./components/FeaturesSection";
import ReviewSection from "./components/ReviewSection";
import FaqSection from "./components/FaqSection";
import TradingCoursesSection from "./components/TradingCoursesSection";
import BlogSection from "./components/BlogSection";
import WhyChooseUs from "./components/WhyChooseUs";
import StatsCounter from "./components/StatsCounter";
import CtaBanner from "./components/CtaBanner";

export const metadata = {
  title: 'yoforex | Premium Trading Solutions & Expert Signals',
  description: 'Access VIP trading signals, prop firm passing, account management, automated trading solutions, and expert consultations. Transform your trading journey with yoforex.',
  keywords: 'trading signals, prop firm, account management, automated trading, forex, trading bots, expert advisors',
  openGraph: {
    title: 'yoforex | Premium Trading Solutions',
    description: 'Transform your trading journey with expert-led solutions.',
    url: 'https://yoforex.com',
    siteName: 'yoforex',
    type: 'website',
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />

      <div className="bg-white w-full py-12 flex justify-center">
        <AdvancedCarousel />
      </div>

      <WhyChooseUs />

      <FeaturesSection />

      <StatsCounter />

      <TradingCoursesSection />

      <PowerfulPlatformSection />

      <ReviewSection />

      <FaqSection />

      <CtaBanner />

      <BlogSection />
    </>
  );
}
