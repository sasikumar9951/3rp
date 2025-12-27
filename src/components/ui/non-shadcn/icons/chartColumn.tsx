"use client";

import { motion } from "motion/react";
import type { Variants } from "motion/react";

interface ChartColumnProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  strokeWidth?: number;
  stroke?: string;
}

const frameVariants: Variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 1 },
};

const lineVariants: Variants = {
  animate: {
    pathLength: [0, 1, 0],
    opacity: [0, 1, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const ChartColumn = ({
  width = 28,
  height = 28,
  strokeWidth = 2,
  stroke = "#011F5B",
  ...props
}: ChartColumnProps) => {
  return (
    <div
      style={{
        cursor: "pointer",
        userSelect: "none",
        padding: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 24 24"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <motion.path
          variants={lineVariants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          transition={{ delay: 0.1 }}
          d="M13 17V9"
        />
        <motion.path
          variants={lineVariants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          transition={{ delay: 0.2 }}
          d="M18 17V5"
        />
        <motion.path variants={frameVariants} d="M3 3v16a2 2 0 0 0 2 2h16" />
        <motion.path
          variants={lineVariants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          transition={{ delay: 0 }}
          d="M8 17v-3"
        />
      </svg>
    </div>
  );
};

export { ChartColumn };