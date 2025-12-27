import React, { useState, useEffect, useRef } from "react";
import Badge from "@/components/ui/non-shadcn/Badge";
import { PiFolderSimple } from "react-icons/pi";
import { motion, AnimatePresence, useInView } from "framer-motion";

const cardShadow =
  "rgba(0,0,0,0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0,0,0,0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0,0,0,0.07) 0px 3.62176px 3.62176px -2px, rgba(0,0,0,0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0,0,0,0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0,0,0,0.02) 0px 30px 30px -4px, rgb(255,255,255) 0px 3px 1px 0px inset";

const projectsData = [
  {
    id: 1,
    label: "PROJECT 1",
    number: "01",
    title: "MedixCare — AI Triage Assistant for Healthcare",
    description:
      "We built a custom AI triage assistant that evaluates symptoms and routes patients to the appropriate care level.",
    imageSrc:
      "https://framerusercontent.com/images/N22bVoJydO38s0kOIVYogSPk7IE.png",
    stats: [
      { value: "60", label: "Reduced average wait" },
      { value: "40", label: "Rise in patient satisfaction" },
    ],
  },
  {
    id: 2,
    label: "PROJECT 2",
    number: "02",
    title: "NeoMart — Smart Product Recommendations",
    description:
      "Integrated AI-driven product recommendations based on real-time user behavior and historical data.",
    imageSrc:
      "https://framerusercontent.com/images/BwNHgCwBJgiHR9pSigXsPoydm0.png",
    stats: [
      { value: "80", label: "Boosted order value" },
      { value: "50", label: "Reduced cart dropoff" },
    ],
  },
  {
    id: 3,
    label: "PROJECT 3",
    number: "03",
    title: "Workwise — Automated HR Workflow Bot",
    description:
      "Developed an AI-powered workflow automation bot for onboarding, leave requests, and FAQ handling.",
    imageSrc:
      "https://framerusercontent.com/images/I11kmPYZO5IptYaE3LYgilI1Xk.jpeg",
    stats: [
      { value: "50", label: "Faster processing" },
      { value: "48", label: "Cost reduction" },
    ],
  },
];

// Animated Counter Component
const AnimatedCounter = ({
  value,
  duration = 0.8,
}: {
  value: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = parseInt(value);
    const increment = target / (duration * 60); // 60fps
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span className="text-3xl font-bold text-secondary-navy">{count}</span>;
};

// Animated Text Component
const AnimatedText = ({
  text,
  delay = 0.2,
}: {
  text: string;
  delay?: number;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 15); // Much faster typing speed

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  useEffect(() => {
    setDisplayText("");
    setCurrentIndex(0);
  }, [text]);

  return (
    <motion.div
      className="text-secondary-navy leading-relaxed opacity-80"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {displayText}
      <span className="animate-pulse">|</span>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const selectedProject =
    projectsData.find((project) => project.id === selectedProjectId) ||
    projectsData[0];

  const handleProjectChange = (projectId: number) => {
    if (projectId !== selectedProjectId && !isAnimating) {
      setIsAnimating(true);
      setSelectedProjectId(projectId);

      // Reset animation state after animation completes
      setTimeout(() => {
        setIsAnimating(false);
      }, 1000);
    }
  };

  // Auto advance project every 3 seconds
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setSelectedProjectId((prevId) => {
        const nextId = prevId === projectsData.length ? 1 : prevId + 1;
        return nextId;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section
      id="projects"
      className="py-20 px-4 md:px-8 "
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            <Badge
              icon={<PiFolderSimple className="w-5 h-5 text-secondary-navy" />}
              text="PROJECTS"
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
              style={{ marginBottom: 2 }}
            />
          </motion.div>
          <motion.h2
            className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-3 text-center mt-4 font-nulshock"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            Proven Impact &amp; Results
          </motion.h2>
          <motion.p
            className="text-base md:text-lg text-secondary-navy text-center max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            Explore Projects that reflect our AI expertise &amp; real world
            impact
          </motion.p>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          className="bg-white rounded-[20px] p-6"
          style={{ boxShadow: cardShadow }}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
        >
          {/* Tabs */}
          <motion.div
            className="flex space-x-2 mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          >
            {projectsData.map((project, index) => (
              <motion.button
                key={project.id}
                onClick={() => handleProjectChange(project.id)}
                disabled={isAnimating}
                className={`flex-1 py-4 px-4 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  selectedProjectId === project.id
                    ? "bg-[#f5f5f5] text-gray-900"
                    : "bg-[#f5f5f5] text-gray-500"
                } ${
                  isAnimating
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:scale-105"
                }`}
                style={{ boxShadow: cardShadow }}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: 0.6 + index * 0.1,
                }}
              >
                {project.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProjectId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col lg:flex-row gap-8"
            >
              {/* Image Section */}
              <motion.div
                className="lg:w-2/5"
                initial={{ scale: 0.98 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div
                  className="rounded-[16px] overflow-hidden"
                  style={{ boxShadow: cardShadow }}
                >
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.title}
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </motion.div>

              {/* Text Content Section */}
              <div className="lg:w-3/5 flex flex-col justify-center">
                <div className="space-y-4">
                  {/* Project Number */}
                  <motion.p
                    className="text-2xl font-bold text-gray-400"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.05 }}
                  >
                    {selectedProject.number}
                  </motion.p>

                  {/* Project Title */}
                  <motion.h3
                    className="text-2xl font-bold text-secondary-navy leading-tight"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    {selectedProject.title.split(" — ")[0]}
                    <span className="text-secondary-navy font-normal">
                      {" "}
                      — {selectedProject.title.split(" — ")[1]}
                    </span>
                  </motion.h3>

                  {/* Project Description */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.15 }}
                  >
                    <AnimatedText text={selectedProject.description} />
                  </motion.div>
                </div>

                {/* Statistics Cards */}
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  {selectedProject.stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      className="bg-white rounded-xl p-4"
                      style={{ boxShadow: cardShadow }}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.25,
                        delay: 0.25 + index * 0.05,
                      }}
                    >
                      <div className="flex items-center justify-center mb-2">
                        <AnimatedCounter value={stat.value} />
                        <span className="text-lg font-bold text-secondary-navy ml-1">
                          %
                        </span>
                      </div>
                      <p className="text-center text-secondary-navy text-sm opacity-80">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
