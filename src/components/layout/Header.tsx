"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "@/components/ui/non-shadcn/Button";
import { useRouter } from "next/navigation";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    "Home",
    "Features",
    "Services",
    "Projects",
    "Products",
    "Contact",
  ];

  return (
    <>
      {/* Header Navigation */}
      <motion.header
        className="font-nasalization fixed top-0 left-1/2 transform -translate-x-1/2 z-50 flex items-center justify-between px-8 py-2 transition-all duration-500 ease-out bg-transparent"
        style={{
          width: isScrolled ? "95%" : "100%",
          maxWidth: isScrolled ? "1000px" : "100%",
          borderRadius: isScrolled ? "12px" : "0px",
          marginTop: isScrolled ? "8px" : "0px",
          // backgroundColor: isScrolled && "rgba(255, 255, 255, 0.15)",
          backdropFilter: isScrolled ? "blur(10px) saturate(50%)" : "blur(0px)",
          borderBottom: isScrolled ? "1px solid rgba(0, 0, 0, 0.03)" : "none",
          boxShadow: isScrolled ? "0 2px 8px rgba(0, 0, 0, 0.05)" : "none",
          WebkitBackdropFilter: isScrolled
            ? "blur(2px) saturate(50%)"
            : "blur(0px)",
        }}
      >
        {/* Logo */}
        <motion.div
          className="md:block hidden flex items-center cursor-pointer backdrop-blur-10xl bg-transparent"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={() => {
            setIsMenuOpen(false);
            router.push("/");
          }}
        >
          <Image
            src="/3RP TECHNETIUM.png"
            alt="3RP TECHNETIUM"
            width={200}
            height={100}
            className="object-cover"
          />
        </motion.div>

        {/* Logo */}
        <motion.div
          className="md:hidden block flex items-center cursor-pointer backdrop-blur-10xl bg-transparent"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={() => {
            setIsMenuOpen(false);
            router.push("/");
          }}
        >
          <Image
            src="/3RP TECHNETIUM.png"
            alt="3RP TECHNETIUM"
            width={150}
            height={100}
            className="object-cover"
          />
        </motion.div>

        {/* Navigation Menu */}
        <motion.nav
          className="hidden md:flex items-center gap-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {menuItems.map((item) => (
            <motion.a
              key={item}
              href={
                item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`
              }
              className="text-secondary-navy hover:text-secondary-navy transition-all duration-100 font-normal relative"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
              {/* Subtle underline effect on hover */}
              <motion.div
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-100"
                whileHover={{ width: "100%" }}
              />
            </motion.a>
          ))}
        </motion.nav>

        {/* Desktop Get Started Button */}
        <motion.div
          className="hidden md:block rounded-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{
            boxShadow:
              "0 16px 32px 0 rgba(0,0,0,0.40), 0 2px 8px rgba(0,0,0,0.18)",
          }}
        >
          <Button variant="primary">Get Started</Button>
        </motion.div>

        {/* Hamburger Menu Button for Mobile */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {/* Hamburger icon lines */}
          <span
            className={`block h-0.5 w-full bg-secondary transform transition duration-300 ease-in-out ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-secondary transition duration-300 ease-in-out ${
              isMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-secondary transform transition duration-300 ease-in-out ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </motion.header>

      {/* Mobile Expanded Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed left-1/2 transform -translate-x-1/2 z-40 bg-white shadow-lg rounded-b-lg p-6 flex flex-col"
          style={{
            top: isScrolled ? "72px" : "64px",
            width: isScrolled ? "95%" : "100%",
            maxWidth: isScrolled ? "1200px" : "100%",
            borderRadius: isScrolled ? "0 0 12px 12px" : "0 0 8px 8px",
          }}
        >
          {/* Menu Items */}
          <nav className="flex flex-col gap-4 mb-6">
            {menuItems.map((item) => (
              <a
                key={item}
                href={
                  item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`
                }
                className="text-secondary-navy text-md ml-6 font-normal hover:text-secondary-navy hover:font-semibold transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Get Started Button */}
          <Button variant="primary" className="w-full py-3 text-center">
            Get Started
          </Button>
        </motion.div>
      )}

      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-20"></div>
    </>
  );
};
export default Header;
