"use client"
import React, { useRef } from "react";
import ProcessCard from "@/components/ui/non-shadcn/ProcessCard";
import { BsDiagram3, BsRocket, BsLifePreserver } from "react-icons/bs";
import Badge from "../ui/non-shadcn/Badge";
import { PiStepsFill } from "react-icons/pi";
import { motion, useInView } from "framer-motion";
import { Rocket } from "../ui/non-shadcn/icons/rocket";
import { WandSparkles } from "../ui/non-shadcn/icons/WandSparkles";
import { Layers } from "../ui/non-shadcn/icons/Layers";
import { Bolt } from "../ui/non-shadcn/icons/Bolt";

const processData = [
  {
    icon: <Bolt className="w-6 h-6" />,
    title: "Workflow Assessment",
    description:
      "We begin by examining your existing workflows to identify where AI can deliver the greatest impact.",
    number: "01",
    imageSrc:
      "https://framerusercontent.com/images/I11kmPYZO5IptYaE3LYgilI1Xk.jpeg",
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Deploy with Confidence",
    description:
      "Our team develops custom AI systems built around your goals, ensuring safe and reliable deployment.",
    number: "02",
    imageSrc:
      "https://framerusercontent.com/images/ozpQ1n5ntn1iNwWiM7StpAZO2IM.jpeg",
  },
  {
    icon: <WandSparkles className="w-6 h-6" />,
    title: "Ongoing Support & Optimization",
    description:
      "After deployment, we provide support and refine your AI systems to keep them performing at their best.",
    number: "03",
    imageSrc:
      "https://framerusercontent.com/images/rL2mn1WNvlJqhxa5RfsgWqkaxg.png",
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-20 px-4 md:px-8 ">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div 
          className="flex flex-col items-center mb-12"
          initial={{ opacity: 0, x: -80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Badge
            icon={<PiStepsFill className="w-5 h-5 text-secondary-navy" />}
            text="PROCESS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 text-center mt-4 font-nulshock">
            Simple &amp; Scalable
          </h2>
          <p className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto">
            A transparent process of collaboration and feedback
          </p>
        </motion.div>

        {/* Cards Grid - Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* First card: tall, spans full height on large screens */}
          <motion.div 
            className="lg:row-span-2"
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <ProcessCard 
              {...processData[0]} 
              className="h-[500px] md:h-[600px] lg:h-[700px]" 
              imageHeight="h-[80%]"
            />
          </motion.div>

          {/* Second and third cards: stacked, each half height on large screens */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            >
              <ProcessCard 
                {...processData[1]} 
                className="h-[300px] md:h-[350px] lg:h-[340px]" 
                imageHeight="h-[50%]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            >
              <ProcessCard 
                {...processData[2]} 
                className="h-[300px] md:h-[350px] lg:h-[340px]" 
                imageHeight="h-[50%]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
