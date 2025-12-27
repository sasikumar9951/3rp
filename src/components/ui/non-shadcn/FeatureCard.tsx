"use client"
import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
  cardClass?: string;
}

const FeatureCard = ({
  title,
  description,
  icon,
  image,
  cardClass = "",
}: FeatureCardProps) => (
  <div
    className={`bg-[#f5f5f5] md:h-70 rounded-2xl shadow-xl p-5 flex flex-col md:flex-row items-stretch relative transition hover:shadow-2xl ${cardClass}`}
    style={{
      boxShadow:
        "rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset",
      width: "100%",
      minWidth: 0,
    }}
  >
    {image && (
      <div
        className="w-full md:w-[60%] h-[160px] md:h-full md:mt-3 rounded-2xl shadow mx-auto mb-4 md:mb-0 md:mr-6 flex-shrink-0"
        style={{
          boxShadow:
            "rgba(0,0,0,0.08) 0px 0.7px 0.7px -0.67px, rgba(0,0,0,0.08) 0px 1.8px 1.8px -1.33px, rgba(0,0,0,0.07) 0px 3.6px 3.6px -2px, rgba(0,0,0,0.07) 0px 6.87px 6.87px -2.67px, rgba(0,0,0,0.05) 0px 13.65px 13.65px -3.33px, rgba(0,0,0,0.02) 0px 30px 30px -4px",
          borderRadius: "24px",
          maxHeight: "220px",
        }}
      >
        <img
          src={image}
          alt={title}
          className="block w-full h-full object-cover"
          style={{
            borderRadius: "24px",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    )}
    <div className="flex flex-col justify-center px-2 md:px-6 py-4 md:py-6 w-full">
      <div className="flex md:flex-col gap-4 items-center mb-3">
        <div
          className="rounded-lg shadow-lg p-2 border-t-1"
          style={{
            boxShadow:
              "rgba(171,171,171,0.64) 0px 0.7px 0.7px -0.54px, rgba(171,171,171,0.63) 0px 1.8px 1.8px -1.08px, rgba(171,171,171,0.61) 0px 3.6px 3.6px -1.62px, rgba(171,171,171,0.58) 0px 6.87px 6.87px -2.16px, rgba(171,171,171,0.51) 0px 13.65px 13.65px -2.7px, rgba(171,171,171,0.35) 0px 30px 30px -3.25px",
          }}
        >
          {icon}
        </div>
        <h3 className="font-semibold text-lg text-secondary-navy mt-2">{title}</h3>
      </div>
      <p className="text-secondary-navy text-sm text-center">{description}</p>
    </div>
  </div>
);

export default FeatureCard;
