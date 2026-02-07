import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TestimonialsSection from "./components/TestimonialSection";
import CallToAction from "./components/CallToAction";
import FAQSection from "./components/FAQSection";
import SupportCard from "./components/SupportCard";

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <TestimonialsSection />
         <CallToAction />
         <FAQSection/>
         <SupportCard/>
    </div>
  );
}

export default App;
