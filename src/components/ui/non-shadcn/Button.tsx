"use client";

import { motion } from "framer-motion";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}

// const baseShadow =
//   "rgba(61,61,61,0.72) 0px 0.6px 1.08px -1.25px, rgba(61,61,61,0.64) 0px 2.29px 4.12px -2.5px, rgba(61,61,61,0.25) 0px 10px 18px -3.75px, rgba(0,0,0,0.35) 0px 0.7px 0.7px -0.58px, rgba(0,0,0,0.34) 0px 1.8px 1.8px -1.17px, rgba(0,0,0,0.33) 0px 3.6px 3.6px -1.75px, rgba(0,0,0,0.3) 0px 6.87px 6.87px -2.33px, rgba(0,0,0,0.26) 0px 13.65px 13.65px -2.92px, rgba(0,0,0,0.15) 0px 30px 30px -3.5px";
// const secondaryShadow =
//   "rgba(158,158,158,0.69) 0px 0.7px 0.7px -0.58px, rgba(158,158,158,0.68) 0px 1.8px 1.8px -1.17px, rgba(158,158,158,0.65) 0px 3.6px 3.6px -1.75px, rgba(158,158,158,0.61) 0px 6.87px 6.87px -2.33px, rgba(158,158,158,0.52) 0px 13.65px 13.65px -2.92px, rgba(158,158,158,0.3) 0px 30px 30px -3.5px, #fff 0px 3px 1px 0px inset";

// Gradient shadow for hover effect
const gradientShadow =
  "0px 4px 24px rgba(0, 153, 255, 0.4), 0px 8px 32px rgba(92, 127, 255, 0.3), 0px 12px 40px rgba(133, 117, 255, 0.2)";

const Button = ({
  children,
  icon,
  variant = "primary",
  href,
  className = "",
  style,
}: ButtonProps) => {
  const base =
    variant === "primary"
      ? "btn-secondary-new text-white font-nasalization"
      : "bg-[#f5f5f5] text-secondary-navy hover:bg-gray-200 font-nasalization";
  // const shadow = variant === "primary" ? baseShadow : secondaryShadow;

  const btn = (
    <motion.button
      className={`px-6 py-3 rounded-lg font-semibold shadow-lg flex hover:cursor-pointer items-center gap-2 transition-all duration-300 ${base} ${className}`}
      style={{
        // boxShadow: shadow,
        ...style,
      }}
      whileHover={{
        boxShadow: gradientShadow,
      }}
      whileTap={{
        scale: 0.98,
      }}
      type={href ? undefined : "button"}
    >
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </motion.button>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={`no-underline ${className}`}
        style={{
          // boxShadow: shadow,
          ...style,
        }}
        whileHover={{
          boxShadow: gradientShadow,
        }}
        whileTap={{
          scale: 0.98,
        }}
      >
        {btn}
      </motion.a>
    );
  }
  return btn;
};

export default Button;
