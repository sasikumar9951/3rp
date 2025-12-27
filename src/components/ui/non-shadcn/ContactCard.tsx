"use client";
import React from "react";
import { IconType } from "react-icons";

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

const ContactCard: React.FC<ContactCardProps> = ({
  icon,
  title,
  description,
  link,
  linkText,
}) => {
  return (
    <div
      className=" rounded-2xl p-6 w-full"
      style={{
        boxShadow:
          "rgba(0, 0, 0, 0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0, 0, 0, 0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0, 0, 0, 0.07) 0px 3.62176px 3.62176px -2px, rgba(0, 0, 0, 0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0, 0, 0, 0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0, 0, 0, 0.02) 0px 30px 30px -4px, rgb(255, 255, 255) 0px 3px 1px 0px inset",
      }}
    >
      <div className="space-y-4">
        {/* Icon */}
        <div className="flex items-center">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(180deg, rgb(0, 0, 0) 0%, rgb(255, 255, 255) 170%)",
              boxShadow:
                "rgba(171, 171, 171, 0.64) 0px 0.706592px 0.706592px -0.541667px, rgba(171, 171, 171, 0.63) 0px 1.80656px 1.80656px -1.08333px, rgba(171, 171, 171, 0.61) 0px 3.62176px 3.62176px -1.625px, rgba(171, 171, 171, 0.58) 0px 6.8656px 6.8656px -2.16667px, rgba(171, 171, 171, 0.51) 0px 13.6468px 13.6468px -2.70833px, rgba(171, 171, 171, 0.35) 0px 30px 30px -3.25px",
            }}
          >
            <div className="text-white text-xl">{icon}</div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-secondary-navy text-sm opacity-80 leading-relaxed">
            {description}
          </p>
          <p className="text-secondary-navy text-sm">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-secondary-navy transition-colors"
            >
              {linkText}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactCard; 