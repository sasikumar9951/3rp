"use client"
import React from 'react';
import { FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import UseAnimations from "react-useanimations";
import instagram from 'react-useanimations/lib/instagram';
import linkedin from 'react-useanimations/lib/linkedin';
import twitter from 'react-useanimations/lib/twitter';

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

interface TeamCardProps {
  name: string;
  role: string;
  images: string;
  twitterUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
}

const iconButtonClass = "bg-white rounded-md p-2 shadow-md transition-colors";

const TeamCard: React.FC<TeamCardProps> = ({ name, role, images, twitterUrl, instagramUrl, linkedinUrl }) => {
  return (
    <div
      className="bg-white md:h-[400px] rounded-2xl p-6 mb-12 flex flex-col gap-3 max-w-full min-w-[280px] transition-shadow"
      style={{ boxShadow: cardShadow }}
    >
      {/* User Info */}
      <div className="flex flex-col gap-1 mb-2">
        <p className="text-secondary-navy font-semibold text-left text-2xl">{name}</p>
        <p className="text-secondary-navy text-opacity-80 text-md mt-2">{role}</p>
      </div>

      {/* Social Icons */}
      <div className="flex gap-3 mb-2 h-12 transition-colors">
        {twitterUrl && (
          <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className={iconButtonClass} aria-label="Twitter">
            <UseAnimations animation={twitter} size={34} />
          </a>
        )}
        {instagramUrl && (
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={iconButtonClass} aria-label="Instagram">
            <UseAnimations animation={instagram} size={34} />
          </a>
        )}
        {linkedinUrl && (
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={iconButtonClass} aria-label="LinkedIn">
            <UseAnimations animation={linkedin} size={34} />
          </a>
        )}
      </div>

      {/* Profile Image */}
      <div className="rounded-lg overflow-hidden shadow-md mt-2 w-full h-60 md:h-50 flex items-center justify-center bg-gray-100">
        <img
          src={images}
          alt={`${name} profile`}
          className="w-full h-full object-cover rounded-lg"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default TeamCard;
