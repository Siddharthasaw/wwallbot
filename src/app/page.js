
import HeroSection from "./components/HeroSection";
import AdvancedCarousel from "./components/AdvancedCarousel";
import PowerfulPlatformSection from "./components/PeaceOfMindSection";
import FeaturesSection from "./components/FeaturesSection";
import RealAccountManagement from "./components/RealAccountManagement";



export default function Home() {
  return (
   <>
       
      <HeroSection/>

      <div className="bg-white w-full py-12 flex justify-center">
      <AdvancedCarousel />
    </div>

      <FeaturesSection/>

       <PowerfulPlatformSection/>

     <RealAccountManagement/>

    

    
  
     
  
    

   </>
  );
}
