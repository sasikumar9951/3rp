"use client";
import React, { useRef, useState, useEffect } from "react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaGoogle,
  FaTwitter,
  FaTiktok,
  FaGithub,
} from "react-icons/fa6";
import { GoStack } from "react-icons/go";
import { FiRepeat, FiSettings } from "react-icons/fi";
import { LuClock3 } from "react-icons/lu";
import Badge from "../ui/non-shadcn/Badge";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Integration } from "@/types/integration";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

// Fallback icons in case of loading issues
const fallbackIcons = [
  <FaLinkedinIn size={32} className="text-secondary-navy" key="linkedin-fallback" />,
  <FaFacebookF size={32} className="text-secondary-navy" key="facebook-fallback" />,
  <FaGoogle size={32} className="text-secondary-navy" key="google-fallback" />,
  <FaTwitter size={32} className="text-secondary-navy" key="twitter-fallback" />,
  <FaTiktok size={32} className="text-secondary-navy" key="tiktok-fallback" />,
  <FaGithub size={32} className="text-secondary-navy" key="github-fallback" />,
];

const Integrations = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  // State for dynamic integrations
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [currentSet, setCurrentSet] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch integrations from API
  useEffect(() => {
    const fetchIntegrations = async () => {
      try {
        const response = await fetch('/api/integrations');
        if (response.ok) {
          const data = await response.json();
          setIntegrations(data.integrations || []);
        }
      } catch (error) {
        console.error('Failed to fetch integrations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIntegrations();
  }, []);

  // Get current 6 icons (3 left, 3 right) ensuring no duplicates
  const getCurrentIcons = () => {
    if (loading) {
      // Show loading placeholders
      return {
        leftIcons: Array(3).fill(0).map((_, index) => (
          <div 
            key={`loading-left-${index}`}
            className="w-8 h-8 bg-gray-200 animate-pulse rounded"
          />
        )),
        rightIcons: Array(3).fill(0).map((_, index) => (
          <div 
            key={`loading-right-${index}`}
            className="w-8 h-8 bg-gray-200 animate-pulse rounded"
          />
        )),
      };
    }

    if (integrations.length < 6) {
      // Use fallback icons if not enough data
      return {
        leftIcons: fallbackIcons.slice(0, 3),
        rightIcons: fallbackIcons.slice(3, 6),
      };
    }

    const totalSets = Math.floor(integrations.length / 6);
    const setIndex = currentSet % totalSets;
    const startIndex = setIndex * 6;
    
    const currentSixIcons = integrations.slice(startIndex, startIndex + 6);
    
    return {
      leftIcons: currentSixIcons.slice(0, 3).map((integration, index) => (
        <Image 
          key={`${integration.id}-${setIndex}-${index}`}
          src={integration.image} 
          alt={integration.name}
          width={70}
          height={70}
          className="object-contain w-full h-full"
          onError={(e) => {
            // Fallback to a default integration icon on error
            console.error(`Failed to load image for ${integration.name}`);
          }}
        />
      )),
      rightIcons: currentSixIcons.slice(3, 6).map((integration, index) => (
        <Image 
          key={`${integration.id}-${setIndex}-${index + 3}`}
          src={integration.image} 
          alt={integration.name}
          width={70}
          height={70}
          className="object-contain w-full h-full"
          onError={(e) => {
            // Fallback to a default integration icon on error
            console.error(`Failed to load image for ${integration.name}`);
          }}
        />
      )),
    };
  };

  // Auto-rotate icons every 3 seconds
  useEffect(() => {
    if (integrations.length >= 6) {
      const interval = setInterval(() => {
        setCurrentSet(prev => prev + 1);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [integrations.length]);

  const { leftIcons, rightIcons } = getCurrentIcons();

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };
  const fadeDown = {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };
  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: (i = 1) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, delay: i * 0.15 },
    }),
  };
  const fadeRight = {
    hidden: { opacity: 0, x: 60 },
    visible: (i = 1) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, delay: i * 0.15 },
    }),
  };
  const zoomIn = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } },
  };

  return (
    <section
      id="integrations"
      className="w-full py-16  flex flex-col items-center"
      ref={ref}
    >
      <div className="max-w-6xl w-full flex flex-col items-center px-4">
        {/* Heading */}
        <motion.div
          className="flex flex-col items-center mb-8"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Badge
            icon={<GoStack className="w-5 h-5 text-secondary-navy" />}
            text="INTEGRATIONS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy text-center mt-4 font-nulshock">
            Integrates with
          </h2>
          <p className="text-base text-secondary-navy text-center mt-2">
            Seamlessly integrate with your favorite tools
          </p>
        </motion.div>
        {/* Main grid */}
        <div
          className="relative w-full flex flex-col items-center"
          style={{ minHeight: 420 }}
        >
          {/* Desktop layout */}
          <div
            className="hidden md:grid grid-cols-5 gap-0 w-full items-center relative"
            style={{ minHeight: 420 }}
          >
            {/* Left icons */}
            <div className="flex flex-col gap-16 items-center justify-center h-full">
              <AnimatePresence mode="wait">
                {leftIcons.map((icon, i) => (
                  <motion.div
                    key={`left-${currentSet}-${i}`}
                    style={{ boxShadow: cardShadow }}
                    className="bg-white h-22 w-22 p-1 rounded-xl flex items-center justify-center"
                    custom={i}
                    variants={fadeLeft}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    exit={{ opacity: 0, x: -60, transition: { duration: 0.5 } }}
                  >
                    {icon}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div></div>
            {/* Center logo */}
            <motion.div
              className="flex flex-col items-center justify-center"
              variants={zoomIn}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <div
                style={{
                  boxShadow: cardShadow,
                }}
                className="bg-white rounded-xl flex items-center justify-center h-22 w-22"
              >
                <Image
                  src="/iconxx.png"
                  alt="3RP TECHNETIUM_Icon"
                  width={25}
                  height={25}
                  className="object-fit p-3 w-full h-full"
                />
              </div>
            </motion.div>
            <div></div>
            {/* Right icons */}
            <div className="flex flex-col gap-16 items-center justify-center h-full">
              <AnimatePresence mode="wait">
                {rightIcons.map((icon, i) => (
                  <motion.div
                    key={`right-${currentSet}-${i}`}
                    style={{ boxShadow: cardShadow }}
                    className="bg-white h-22 w-22 p-1 rounded-xl flex items-center justify-center"
                    custom={i}
                    variants={fadeRight}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    exit={{ opacity: 0, x: 60, transition: { duration: 0.5 } }}
                  >
                    {icon}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {/* SVG lines for right-angled connections */}
            <svg
              className="absolute left-0 top-0 w-full h-full pointer-events-none"
              width="100%"
              height="100%"
              viewBox="0 0 1200 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* LinkedIn (top left) */}
              <path
                d="M 180 50 H 340 Q 360 50 360 90 V 210 H 540"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* Facebook (middle left) */}
              <path
                d="M 180 210 H 540"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* Google (bottom left) */}
              <path
                d="M 180 370 H 340 Q 360 370 360 330 V 210 H 540"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* Twitter (top right) */}
              <path
                d="M 1020 50 H 860 Q 840 50 840 90 V 210 H 660"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* TikTok (middle right) */}
              <path
                d="M 1020 210 H 660"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
              {/* GitHub (bottom right) */}
              <path
                d="M 1020 370 H 860 Q 840 370 840 330 V 210 H 660"
                stroke="#2d6a77"
                strokeDasharray="5,5"
                fill="none"
              />
            </svg>
          </div>
          {/* Mobile layout */}
          <motion.div
            className="md:hidden grid grid-cols-2 gap-6 w-full max-w-xs mx-auto items-center"
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <AnimatePresence mode="wait">
              {[...leftIcons, ...rightIcons].map((icon, index) => (
                <motion.div 
                  key={`mobile-${currentSet}-${index}`}
                  className="bg-white rounded-xl shadow-[0_4px_24px_0_rgba(45,106,119,0.10)] flex items-center justify-center min-h-[60px]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-[50%] h-full flex items-center justify-center">
                    {icon}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
        {/* Features row */}
        <motion.div
          className="flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-center mt-10 w-full"
          variants={fadeDown}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="flex items-center gap-2">
            <FiRepeat className="text-secondary-navy" size={20} />
            <span className="text-sm opacity-80">Seamless Automation</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-[#d8dfe5]"></div>
          <div className="flex items-center gap-2">
            <LuClock3 className="text-secondary-navy" size={20} />
            <span className="text-sm opacity-80">Real-Time Data Sync</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-[#d8dfe5]"></div>
          <div className="flex items-center gap-2">
            <FiSettings className="text-secondary-navy" size={20} />
            <span className="text-sm opacity-80">Customizable Solutions</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Integrations;
