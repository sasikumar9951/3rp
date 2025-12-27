"use client"
import { IoMdSettings } from "react-icons/io";
import Badge from "@/components/ui/non-shadcn/Badge";
import ServiceCard from "@/components/ui/non-shadcn/ServiceCard";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          className="flex flex-col items-center mb-12"
          initial={{ opacity: 0, x: 80 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Badge
            icon={<IoMdSettings className="w-5 h-5 text-secondary-navy" />}
            text="SERVICES"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="mt-8 text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 text-center font-nulshock">
            Our AI-Driven Services
          </h2>
          <p className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto">
            Leverage AI features that boost performance to your business.
          </p>
        </motion.div>
        
        {/* Services Grid - Custom Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Row 1 */}
          {/* AI Strategy Consulting - Small card (left) */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <ServiceCard
              type="strategy"
              title="AI Strategy Consulting"
              description="Get expert guidance to implement AI solutions that drive business growth"
              className="h-full"
            />
          </motion.div>
          
          {/* Content Generation - Large card (right) */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <ServiceCard
              type="content"
              title="Content Generation"
              description="We provide seamless content creation solutions that generate captivating, high-quality content in line with your brand's voice."
              className="h-full"
            />
          </motion.div>

          {/* Row 2 */}
          {/* AI-Powered Chatbots - Large card (left) */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          >
            <ServiceCard
              type="chatbot"
              title="AI-Powered Chatbots"
              description="We develop AI-driven chatbots with advanced cognitive technologies to elevate customer support and automate business operations."
              className="h-full"
            />
          </motion.div>
          
          {/* Automated Workflows - Small card (right) */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          >
            <ServiceCard
              type="workflow"
              title="Automated Workflows"
              description="Automate workflows to streamline tasks, boost efficiency, and save time"
              className="h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;