"use client";
import React from "react";
import FaqCard from "../ui/non-shadcn/FaqCard";
import Badge from "../ui/non-shadcn/Badge";
import { IoIosHelpCircle } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in AI solutions, including machine learning models, automation, chatbots, predictive analytics, and consulting tailored to your business needs.",
  },
  {
    question: "How long does it take to develop an AI solution?",
    answer:
      "Depending on the project's complexity, timelines typically range from 2 to 12 weeks. We'll provide a detailed timeline after our initial discovery call",
  },
  {
    question: "Do I need technical expertise to work with you?",
    answer:
      "No technical background is required! We handle all the complexity for you and explain every step in simple, actionable terms",
  },
  {
    question: "Is my data safe when working with your agency?",
    answer:
      "Absolutely. We follow strict data privacy protocols, comply with GDPR standards, and offer NDAs to ensure your information stays secure",
  },
  {
    question: "Can AI really help my business grow?",
    answer:
      "Yes! AI can automate tasks, enhance customer experiences, uncover insights, and open new revenue streams — and we'll show you exactly how it can work for your business.",
  },
];

const FaqSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="max-w-full px-4 py-12  flex justify-center items-center"
    >
      <div className="md:w-[50%] md:max-w-5xl">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Badge
            icon={<IoIosHelpCircle className="w-5 h-5 text-secondary-navy" />}
            text="FAQS"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="text-[2.2rem] md:text-5xl font-semibold text-secondary-navy mb-2 mt-4 font-nulshock">
            Questions? Answers!
          </h2>
          <p className="text-secondary-navy opacity-80">
            Find Some quick answers to the most common questions.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {faqs.map(({ question, answer }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              <FaqCard question={question} answer={answer} />
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="mt-8 flex items-center justify-center gap-2 text-secondary-navy"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <MdOutlineMailOutline className="w-5 h-5 text-secondary-navy" />
          <span>
            Feel free to mail us for any enquiries :{" "}
            <a
              href="mailto:technetium@support.com"
              className="underline text-secondary-navy hover:text-secondary-navy"
            >
              technetium@support.com
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
