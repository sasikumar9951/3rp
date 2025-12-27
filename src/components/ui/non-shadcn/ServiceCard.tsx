"use client"
import React from "react";
import { MdDashboard, MdDescription, MdChat, MdBolt } from "react-icons/md";
import { FileChartColumn } from "./icons/FileChartColumn";
import { Users } from "./icons/Users";
import { Bolt } from "./icons/Bolt";
import { Rocket } from "./icons/rocket";
import { Podcast } from "./icons/Podcast";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface ServiceCardProps {
  type: "strategy" | "content" | "chatbot" | "workflow";
  title: string;
  description: string;
  className?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ type, title, description, className = "" }) => {
  const getIcon = () => {
    switch (type) {
      case "strategy":
        return <Podcast className="text-secondary-navy w-8 h-8" />;
      case "content":
        return <FileChartColumn className="text-secondary-navy w-8 h-8" />;
      case "chatbot":
        return <Bolt className="text-secondary-navy w-8 h-8" />;
      case "workflow":
        return <Rocket className="text-secondary-navy w-8 h-8" />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl shadow p-6 flex flex-col ${className}`}
      style={{ boxShadow: cardShadow }}
    >
      {/* Icon */}
      <div className="bg-[#f5f5f5] mx-auto rounded-xl shadow p-4 flex items-center justify-center w-16 h-16 mb-6">
        {getIcon()}
      </div>
      
      {/* Content */}
      <div>
        <h3 className="text-2xl text-center font-semibold mb-3 text-secondary-navy">
          {title}
        </h3>
        <p className="text-secondary-navy text-center leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;