import React from "react";
import Button from "./Button";
import { HiCheck } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface ComparisonCardProps {
  title: string;
  points: string[];
  buttonText?: string;
  buttonHref?: string;
}

const ComparisonCard: React.FC<ComparisonCardProps> = ({
  title,
  points,
  buttonText,
  buttonHref,
}) => {
  return (
    <div
      className="bg-white rounded-2xl p-8 flex flex-col gap-6 h-full max-w-md mx-auto border border-gray-100"
      style={{ boxShadow: cardShadow }}
    >
      {/* Title */}
      <h3 className="text-2xl font-bold text-secondary-navy text-center font-nulshock">
        {title}
      </h3>

      {/* Points List */}
      <ul className="space-y-4 flex-1">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-3">
            <HiCheck className="w-5 h-5 text-secondary-navy flex-shrink-0 mt-0.5" />
            <span className="text-secondary-navy text-base">{point}</span>
          </li>
        ))}
      </ul>

      {/* Optional Button */}
      {buttonText && buttonHref && (
        <div className="mt-6">
          <Button
            variant="primary"
            className="w-full text-white rounded-lg font-semibold flex items-center justify-center"
            icon={<HiArrowUpRight className="w-5 h-5" />}
            href={buttonHref}
          >
            {buttonText}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ComparisonCard;
