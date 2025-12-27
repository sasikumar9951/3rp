"use client";

import { motion } from "framer-motion";

const Title = () => {
  return (
    <h1 
      className="text-4xl md:text-[5.5rem] tracking-tight text-secondary-navy font-semibold font-nulshock"
      style={{
        // background: 'linear-gradient(25deg, rgb(14, 28, 41) 34%, rgb(255, 255, 255) 124%)',
        WebkitBackgroundClip: 'text',
        // WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}
    >
      TECHNETIUM
    </h1>
  );
};

export default Title; 