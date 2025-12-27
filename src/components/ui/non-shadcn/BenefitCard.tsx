import { motion } from "framer-motion";

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  initial?: any;
  animate?: any;
  transition?: any;
  whileHover?: any;
  whileTap?: any;
}

const cardShadow = "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

const BenefitCard = ({
  icon,
  title,
  description,
  className,
  initial,
  animate,
  transition,
  whileHover,
  whileTap,
}: BenefitCardProps) => (
  <motion.div
    className={`bg-white flex flex-col gap-4 rounded-2xl p-6 border border-[#e5e5e5] shadow-[0_2px_8px_0_rgba(0,0,0,0.04)] flex flex-col items-start ${className || ""}`}
    style={{ boxShadow: cardShadow }}
    initial={initial}
    animate={animate}
    transition={transition}
    whileHover={whileHover}
    whileTap={whileTap}
  >
    <div className="w-16 h-16  rounded-xl shadow-[0_1.5px_8px_0_rgba(0,0,0,0.04)] flex items-center justify-center mb-4 mx-auto"
    style={{
      boxShadow:
        "rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset",
    }}
    >
      {icon}
    </div>
    <h3 className="text-2xl font-semibold mb-2 text-secondary-navy text-center mx-auto">
      {title}
    </h3>
    <p className="text-secondary-navy text-md text-center">
      {description}
    </p>
  </motion.div>
);

export default BenefitCard;
