import Hero from "@/app/components/sections/Hero";
import TrustBar from "@/app/components/sections/TrustBar";
import FeaturedProducts from "@/app/components/sections/FeaturedProducts";
import WhyChooseUs from "@/app/components/sections/WhyChooseUs";
import HowItWorks from "@/app/components/sections/HowItWorks";
import Testimonials from "@/app/components/sections/Testimonials";
import FinalCTA from "@/app/components/sections/FinalCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
