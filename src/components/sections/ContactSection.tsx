"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import Badge from "../ui/non-shadcn/Badge";
import ContactCard from "../ui/non-shadcn/ContactCard";
import ContactForm, { ContactFormRef } from "../ui/non-shadcn/ContactForm";
import { MdOutlinePhone, MdOutlineMail } from "react-icons/md";
import { toast } from "sonner";

const ContactSection: React.FC = () => {
  const ref = useRef(null);
  const contactFormRef = useRef<ContactFormRef>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const data = Object.fromEntries(formData) as {
        name: string;
        email: string;
        phone: string;
        message: string;
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(`Error: ${result.error}`);
      } else {
        toast.success("Message sent successfully");
        // Reset the form after successful submission
        contactFormRef.current?.resetForm();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} className="max-w-full px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Badge
            icon={<MdOutlinePhone className="w-5 h-5 text-secondary-navy" />}
            text="CONTACT"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#ededed] rounded-full shadow"
            style={{ marginBottom: 2 }}
          />
          <h2 className="text-3xl font-bold text-secondary-navy mb-4 mt-4">
            Reach Us At Anytime
          </h2>
          <p className="text-secondary-navy opacity-80 text-center max-w-2xl mx-auto">
            Have questions or need any help? We're here to help you with that
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Left Column - Contact Cards */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {/* Email Card */}
            <ContactCard
              icon={<MdOutlineMail className="w-6 h-6" />}
              title="Email"
              description="Feel free to email me if you have any questions or need more details!"
              link="mailto:technetium@support.com"
              linkText="technetium@support.com"
            />

            {/* Phone Card */}
            <ContactCard
              icon={<MdOutlinePhone className="w-6 h-6" />}
              title="Phone"
              description="Feel free to book a call if that's more convenient and easier for you"
              link="https://calendly.com/"
              linkText="Book a call"
            />
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            className="rounded-2xl p-8"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0, 0, 0, 0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0, 0, 0, 0.07) 0px 3.62176px 3.62176px -2px, rgba(0, 0, 0, 0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0, 0, 0, 0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0, 0, 0, 0.02) 0px 30px 30px -4px, rgb(255, 255, 255) 0px 3px 1px 0px inset",
            }}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <ContactForm
              ref={contactFormRef}
              onSubmit={handleFormSubmit}
              isSubmitting={isSubmitting}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
