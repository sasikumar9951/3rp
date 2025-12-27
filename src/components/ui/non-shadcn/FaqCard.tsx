"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface FaqCardProps {
  question: string;
  answer: string;
}

const FaqCard: React.FC<FaqCardProps> = ({ question, answer }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => setExpanded((prev) => !prev);

  return (
    <div
      className="bg-white rounded-xl p-4 mb-4 cursor-pointer select-none"
      style={{ boxShadow: cardShadow }}
      onClick={toggleExpanded}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleExpanded();
        }
      }}
      aria-expanded={expanded}
      aria-label={`FAQ question: ${question}`}
    >
      <div className="flex justify-between items-center">
        <p className="text-left text-secondary-navy font-semibold">{question}</p>
        <motion.span 
          className="text-secondary-navy"
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <FaChevronDown />
        </motion.span>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ 
              duration: 0.4, 
              ease: "easeInOut",
              opacity: { duration: 0.3 }
            }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-secondary-navy text-sm leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FaqCard;
