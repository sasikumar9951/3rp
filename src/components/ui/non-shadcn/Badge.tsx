"use client";

import { motion } from "framer-motion";
import { BsStars } from "react-icons/bs";

interface BadgeProps {
  icon?: React.ReactNode;
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

const Badge = ({
  icon = <BsStars className="w-5 h-5 text-gray-600" />,
  text,
  className = "inline-flex items-center gap-3 bg-gray-100 px-6 py-2 rounded-[60px] mb-8 shadow-sm border border-gray-200",
  style,
}: BadgeProps) => {
  return (
    <div className={className} style={{
      boxShadow: '0px 0.7065919983928324px 0.7065919983928324px -0.5416666666666666px rgba(0, 0, 0, 0.1), 0px 1.8065619053231785px 1.8065619053231785px -1.0833333333333333px rgba(0, 0, 0, 0.09), 0px 3.6217592146567767px 3.6217592146567767px -1.625px rgba(0, 0, 0, 0.09), 0px 6.8655999097303715px 6.8655999097303715px -2.1666666666666665px rgba(0, 0, 0, 0.09), 0px 13.646761411524492px 13.646761411524492px -2.7083333333333335px rgba(0, 0, 0, 0.08), 0px 30px 30px -3.25px rgba(0, 0, 0, 0.05), inset 0px 3px 1px 0px rgb(255, 255, 255)',
      ...style,
    }}>
      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {icon}
      </motion.div>
      <span className="md:text-sm text-xs font-medium text-secondary-navy">{text}</span>
    </div>
  );
};

export default Badge;