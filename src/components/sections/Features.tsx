"use client"
import { FaRobot, FaCog, FaChartLine, FaCommentDots } from "react-icons/fa";
import { MdStars } from "react-icons/md";
import FeatureCard from "@/components/ui/non-shadcn/FeatureCard";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Badge from "../ui/non-shadcn/Badge";
import Button from "../ui/non-shadcn/Button";
import { Sparkles } from "../ui/non-shadcn/icons/Sparkles";
import { ChartLine } from "../ui/non-shadcn/icons/ChartLine";
import { WandSparkles } from "../ui/non-shadcn/icons/WandSparkles";
import { Bolt } from "../ui/non-shadcn/icons/Bolt";

const features = [
  {
    title: "Cutting-Edge AI",
    description:
      "Deploy AI solutions that adapt quickly, learn fast, and scale with your business needs.",
    icon: <Sparkles className="w-7 h-7 text-white" />,
    image:
      "https://framerusercontent.com/images/jt6hxbLaCBNrS66LsJbeYLxd4no.png",
  },
  {
    title: "Automated Workflows",
    description:
      "Streamline tasks and boost efficiency with powerful, scalable AI-powered automation tools for growing teams and projects.",
    icon: <Bolt className="w-7 h-7 text-white" />,
  },
  {
    title: "Insightful Analytics",
    description:
      "Gain deep, real-time data insights with advanced AI analytics to guide smarter strategies, decisions, and scalable business growth.",
    icon: <ChartLine className="w-7 h-7 text-white" />,
  },
  {
    title: "AI-Powered Support",
    description:
      "Enhance customer experience with AI-driven virtual assistants available for support and engagement.",
    icon: <WandSparkles className="w-7 h-7 text-white" />,
    image:
      "https://framerusercontent.com/images/NUbGSZcPrAH7CFfBazSJOsGIP4.png",
  },
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          className="flex flex-col items-center mb-12"
          initial={{ opacity: 0, x: -80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Badge
            icon={<FaRobot className="w-5 h-5 text-secondary-navy" />}
            text="FEATURES"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mt-6 mb-2 text-center font-nulshock">
            All features in <span className="font-semibold">1 tool</span>
          </h2>
          <p className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto">
            Discover features that simplify workflows & grow your business.
          </p>
        </motion.div>
        {/* Features Grid */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-8">
          {/* First row */}
          <motion.div
            className="md:row-span-1 md:col-span-2"
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <FeatureCard
              {...features[0]}
              cardClass="md:row-span-1 md:col-span-2"
            />
          </motion.div>
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <FeatureCard {...features[1]} cardClass="md:col-span-1 md:row-span-1" />
          </motion.div>
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          >
            <FeatureCard {...features[2]} cardClass="md:col-span-1 md:row-span-1" />
          </motion.div>
          <motion.div
            className="md:col-span-2 md:row-span-1"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          >
            <FeatureCard
              {...features[3]}
              cardClass="md:col-span-2 md:row-span-1"
            />
          </motion.div>
        </div>
        {/* CTA Buttons */}
        <motion.div
          className="flex gap-4 justify-center mt-10"
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
        >
          <Button
            href="./#pricing"
            variant="primary"
            className="rounded-lg"
            icon={
              <svg className="w-4 h-4 ml-1" fill="white" viewBox="0 0 256 256">
                <path d="M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z"></path>
              </svg>
            }
          >
            Get Started
          </Button>
          <Button href="./#services" variant="secondary" className="rounded-lg">
            See Our Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
