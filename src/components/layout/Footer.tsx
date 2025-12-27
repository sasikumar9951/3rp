"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import UseAnimations from "react-useanimations";
import instagram from "react-useanimations/lib/instagram";
import linkedin from "react-useanimations/lib/linkedin";
import twitter from "react-useanimations/lib/twitter";
import { AiOutlineYoutube } from "react-icons/ai";

const Footer = () => {
  const menuItems = ["Features", "Pricing", "Services", "Projects", "Contact"];

  return (
    <footer className="w-full  text-[#232b36] pt-10 pb-2">
      <div className="mx-auto px-6 flex flex-col gap-8">
        {/* Top Row: Logo, Nav, Socials */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Logo and Nav */}
          <div className="flex flex-col gap-6 w-full">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/3RP TECHNETIUM.png"
                alt="3RP TECHNETIUM"
                width={200}
                height={100}
                className="object-contain"
                priority
              />
            </div>
            {/* Navigation Links */}
            <nav className="flex flex-col md:flex-row gap-y-4 flex-wrap gap-x-8 text-base opacity-80">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-secondary-navy hover:text-gray-600 transition-all duration-300 font-normal relative"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  {/* Subtle underline effect on hover */}
                  <motion.div
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all duration-300"
                    whileHover={{ width: "100%" }}
                  />
                </motion.a>
              ))}
            </nav>
          </div>
          {/* Social Icons */}
          <div className="flex flex-row gap-6 items-center justify-start md:justify-end opacity-60 text-[#232b36] text-xl">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-secondary-navy transition-colors"
            >
              <UseAnimations animation={instagram} size={36} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-secondary-navy transition-colors"
            >
              <UseAnimations animation={linkedin} size={36} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-secondary-navy transition-colors"
            >
              <AiOutlineYoutube className="w-9 h-9 text-black hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-secondary-navy transition-colors"
            >
              <UseAnimations animation={twitter} size={36} />
            </a>
          </div>
        </div>
        {/* Divider */}
        <div className="border-t border-[#bfcad6] opacity-60 mt-2"></div>
        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-[#232b36] py-4">
          <div className="mb-2 md:mb-0"></div>
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <span>
              Made by{" "}
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                3RP TECHNETIUM
              </a>
            </span>
            <span>technetium@support.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
