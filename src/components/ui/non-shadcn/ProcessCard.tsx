import React from "react";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface ProcessCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  number: string;
  imageSrc: string;
  className?: string;
  imageHeight?: string;
}

const ProcessCard: React.FC<ProcessCardProps> = ({
  icon,
  title,
  description,
  number,
  imageSrc,
  className = "",
  imageHeight = "h-[200px]",
}) => {
  return (
    <div
      className={`bg-white rounded-[20px] p-6 flex flex-col ${className}`}
      style={{ boxShadow: cardShadow }}
    >
      {/* Icon and Text */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="rounded-[10px] p-2 shadow-[rgba(171,171,171,0.64)_0px_0.7px_0.7px_-0.54px,rgba(171,171,171,0.63)_0px_1.8px_1.8px_-1.08px,rgba(171,171,171,0.61)_0px_3.6px_3.6px_-1.62px,rgba(171,171,171,0.58)_0px_6.9px_6.9px_-2.17px,rgba(171,171,171,0.51)_0px_13.6px_13.6px_-2.71px,rgba(171,171,171,0.35)_0px_30px_30px_-3.25px] text-white"
          style={{
            // background:
            //   "linear-gradient(180deg, rgb(0, 0, 0) 0%, rgb(255, 255, 255) 170%)",
            boxShadow:
              "rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset",
            opacity: 1,
          }}
        >
          {icon}
        </div>
        <div className="flex flex-col flex-grow ml-4">
          <h3
            className="text-[14px] font-semibold text-secondary-navy mb-1"
            style={{ textAlign: "left" }}
          >
            {title}
          </h3>
          <p
            className="text-[12px] text-secondary-navy leading-[18px]"
            style={{ textAlign: "left", opacity: 0.8 }}
          >
            {description}
          </p>
        </div>
      </div>

      {/* Number and Pagination Dots */}
      <div className="flex items-center justify-between mb-4">
        <div
          className="text-[32px] font-bold text-secondary-navy"
          style={{ textAlign: "left" }}
        >
          {number}
        </div>
        <div className="flex space-x-1">
          <span className="w-2 h-2 rounded-full bg-[#4a4a4a] opacity-30"></span>
          <span className="w-2 h-2 rounded-full bg-[#4a4a4a] opacity-30"></span>
          <span className="w-2 h-2 rounded-full bg-[#4a4a4a] opacity-30"></span>
        </div>
      </div>

      {/* Image */}
      <div className={`overflow-hidden rounded-[16px] relative ${imageHeight}`}>
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover rounded-[16px]"
          style={{ objectPosition: "center center" }}
        />
      </div>
    </div>
  );
};

export default ProcessCard;
