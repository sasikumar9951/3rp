"use client";
import HeroSection from "@/components/home/HeroSection";
import FounderNote from "@/components/sections/FounderNote";
import Benefits from "@/components/sections/Benefits";
import Features from "@/components/sections/Features";
import Integrations from "@/components/sections/Integrations";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Customers from "@/components/sections/Customers";
import Comparison from "@/components/sections/Comparison";
import Team from "@/components/sections/Team";
import FaqSection from "@/components/sections/FaqSection";
import { Header } from "@/components";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <div className="min-h-screen font-sans overflow-hidden">
        <div className="gradient-animate">
          <Header />
          <HeroSection />
          <FounderNote />
        </div>
        <div className="gradient-to-sky">
          <Benefits />
        </div>
        <Features />
        <Integrations />
        <Services />
        <Process />
        <Projects />
        <Customers />
        {/* <Pricing /> */}
        <Comparison />
        <Team />
        <FaqSection />
      </div>
      <Footer />
    </>
  );
}
