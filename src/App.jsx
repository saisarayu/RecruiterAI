import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TestimonialsSection from "./components/TestimonialSection";
import CallToAction from "./components/CallToAction";

function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <TestimonialsSection />
         <CallToAction />
    </div>
  );
}

export default App;
