"use client";

import { motion } from "framer-motion";
import Badge from "../ui/non-shadcn/Badge";
import Logo from "../ui/non-shadcn/Logo";
import Title from "../ui/non-shadcn/Title";
import Button from "../ui/non-shadcn/Button";

const HeroSection = () => {
  return (
    <main 
      className="relative flex flex-col items-center justify-center min-h-[80vh] px-8 overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl">
        {/* Badge with Star Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: "easeOut" }}
        >
          <Badge text="AI AUTOMATION FOR BUSINESSES" className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow-[0_1px_4px_0_rgba(0,0,0,0.04)]" style={{marginBottom: 0}} />
        </motion.div>

        {/* Main Title with Logo */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-8 mt-4"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: "easeOut" }}
        >
          <Logo />
          <Title />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-xl md:text-2xl text-secondary-navy mb-12 max-w-2xl mx-auto font-normal leading-relaxed"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: "easeOut" }}
        >
          Custom AI solutions, built for the innovators of tomorrow
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          className="flex flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: "easeOut" }}
        >
          {/* <Button variant="primary" className="min-h-[48px] flex items-center justify-center">
            Get Started
          </Button> */}
          <Button variant="primary" className="min-h-[48px] flex items-center justify-center">See Our Services</Button>
        </motion.div>
      </div>
    </main>
  );
};

export default HeroSection;
