"use client";

import type { Transition, Variants } from "motion/react";
import { motion } from "motion/react";

interface FileChartColumnProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  strokeWidth?: number;
  stroke?: string;
}

const transition: Transition = {
  duration: 0.3,
  opacity: { delay: 0.15 },
};

const variants: Variants = {
  animate: (custom: number) => ({
    pathLength: [0, 1, 1, 0],
    opacity: [0, 1, 1, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatDelay: 0.5,
      delay: 0.1 * custom,
      times: [0, 0.3, 0.7, 1],
    },
  }),
};

const FileChartColumn = ({
  width = 28,
  height = 28,
  strokeWidth = 2,
  stroke = "#011F5B",
  ...props
}: FileChartColumnProps) => {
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
          variants={variants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          custom={0}
          d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
        />
        <motion.path
          variants={variants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          custom={1}
          d="M14 2v4a2 2 0 0 0 2 2h4"
        />
        <motion.path
          variants={variants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          custom={2}
          d="M8 18v-1"
        />
        <motion.path
          variants={variants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          custom={3}
          d="M12 18v-6"
        />
        <motion.path
          variants={variants}
          initial={{ pathLength: 0, opacity: 0 }}
          animate="animate"
          custom={4}
          d="M16 18v-3"
        />
      </svg>
    </div>
  );
};

export { FileChartColumn };
