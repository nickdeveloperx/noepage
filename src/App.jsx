import React, { useEffect, useRef, useState } from "react";
import Navabr from "./components/Navabr";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import Process from "./components/Process";
import Teams from "./components/Teams";
import ContactUs from "./components/ContactUs";
import Faq from "./components/Faq";
import CanvaSection from "./components/CanvaSection";
import QuoteModal from "./components/QuoteModal";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollProgress from "./components/ScrollProgress";
import { QuoteProvider } from "./context/QuoteContext";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

const App = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
  );

  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    const handleMouseLeave = () => {
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.opacity = "0";
        outlineRef.current.style.opacity = "0";
      }
    };

    const handleMouseEnter = () => {
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.opacity = "1";
        outlineRef.current.style.opacity = "1";
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;
        outlineRef.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;
      }

      requestAnimationFrame(animate);
    };
    animate();
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <QuoteProvider>
      <div className="dark:bg-black relative">
        <Toaster />
        <ScrollProgress />
        <Navabr theme={theme} setTheme={setTheme} />
        <Hero />
        <TrustedBy />
        <Services />
        <OurWork />
        <Process />
        <Teams />
        <ContactUs />
        <Faq />
        <CanvaSection />
        <Footer theme={theme} />
        <WhatsAppButton />
        <QuoteModal />

        {/* Custom cursor ring */}

        <div
          style={{ transition: "transform 0.1s ease-out" }}
          ref={outlineRef}
          className="custom-cursor fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-9999"
        ></div>

        {/* Custom cursor dot */}

        <div
          ref={dotRef}
          className="custom-cursor fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-9999"
        ></div>
      </div>
    </QuoteProvider>
  );
};

export default App;
