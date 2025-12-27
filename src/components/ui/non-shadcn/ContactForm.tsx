"use client";
import React, { useState, forwardRef, useImperativeHandle } from "react";

interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
  isSubmitting?: boolean;
}

export interface ContactFormRef {
  resetForm: () => void;
}

const ContactForm = forwardRef<ContactFormRef, ContactFormProps>(({
  onSubmit,
  isSubmitting = false,
}, ref) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  useImperativeHandle(ref, () => ({
    resetForm,
  }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      const formDataObj = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataObj.append(key, value);
      });
      onSubmit(formDataObj);
    }
  };

  const inputStyle = {
    boxShadow:
      "rgba(0, 0, 0, 0.08) 0px 0.706592px 0.706592px -0.666667px, rgba(0, 0, 0, 0.08) 0px 1.80656px 1.80656px -1.33333px, rgba(0, 0, 0, 0.07) 0px 3.62176px 3.62176px -2px, rgba(0, 0, 0, 0.07) 0px 6.8656px 6.8656px -2.66667px, rgba(0, 0, 0, 0.05) 0px 13.6468px 13.6468px -3.33333px, rgba(0, 0, 0, 0.02) 0px 30px 30px -4px, rgb(255, 255, 255) 0px 3px 1px 0px inset",
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="space-y-6">
        {/* Full Name */}
        <label className="block">
          <div className="mb-2">
            <p className="text-sm font-medium text-secondary-navy">Full Name</p>
          </div>
          <div className="relative">
            <input
              type="text"
              name="name"
              placeholder="Ikta Sollork"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3  border-0 rounded-lg focus:outline-none placeholder-gray-500 text-secondary-navy"
              style={inputStyle}
            />
          </div>
        </label>

        {/* Email Address */}
        <label className="block">
          <div className="mb-2">
            <p className="text-sm font-medium text-secondary-navy">Email Address</p>
          </div>
          <div className="relative">
            <input
              type="email"
              name="email"
              required
              placeholder="technetium@support.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none placeholder-gray-500 text-secondary-navy"
              style={inputStyle}
            />
          </div>
        </label>

        {/* Phone Number */}
        <label className="block">
          <div className="mb-2">
            <p className="text-sm font-medium text-secondary-navy">Phone Number</p>
          </div>
          <div className="relative">
            <input
              type="tel"
              name="phone"
              placeholder="9285729378"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none placeholder-gray-500 text-secondary-navy"
              style={inputStyle}
            />
          </div>
        </label>

        {/* How may we assist you? */}
        <label className="block">
          <div className="mb-2">
            <p className="text-sm font-medium text-secondary-navy">
              How may we assist you?
            </p>
          </div>
          <div className="relative">
            <textarea
              name="message"
              placeholder="Give us more info.."
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none placeholder-gray-500 text-secondary-navy resize-none"
              style={inputStyle}
            />
          </div>
        </label>

        {/* Submit Button */}
        <div className="w-full">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-black text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-900 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              boxShadow:
                "rgba(61, 61, 61, 0.72) 0px 0.602187px 1.08394px -1.25px, rgba(61, 61, 61, 0.64) 0px 2.28853px 4.11936px -2.5px, rgba(61, 61, 61, 0.25) 0px 10px 18px -3.75px, rgba(0, 0, 0, 0.35) 0px 0.706592px 0.706592px -0.583333px, rgba(0, 0, 0, 0.34) 0px 1.80656px 1.80656px -1.16667px, rgba(0, 0, 0, 0.33) 0px 3.62176px 3.62176px -1.75px, rgba(0, 0, 0, 0.3) 0px 6.8656px 6.8656px -2.33333px, rgba(0, 0, 0, 0.26) 0px 13.6468px 13.6468px -2.91667px, rgba(0, 0, 0, 0.15) 0px 30px 30px -3.5px",
            }}
          >
            {isSubmitting ? "Sending..." : "Send Your Message"}
          </button>
        </div>
      </div>
    </form>
  );
});

ContactForm.displayName = "ContactForm";

export default ContactForm;
