
import HeroSection from "./components/HeroSection";
import AdvancedCarousel from "./components/AdvancedCarousel";
import PowerfulPlatformSection from "./components/PeaceOfMindSection";
import FeaturesSection from "./components/FeaturesSection";
import ReviewSection from "./components/ReviewSection";
import FaqSection from "./components/FaqSection";
import TradingCoursesSection from "./components/TradingCoursesSection";
import BlogSection from "./components/BlogSection";







export default function Home() {
  return (
   <>
       
      <HeroSection/>

      <div className="bg-white w-full py-12 flex justify-center">
      <AdvancedCarousel />
    </div>

      <FeaturesSection/>

      <TradingCoursesSection />

       <PowerfulPlatformSection/>

        
        <ReviewSection />

        <FaqSection />

       <BlogSection />

     

    

    
  
     
  
    

   </>
  );
}
