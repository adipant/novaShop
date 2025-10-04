"use client";
import React, { useState } from "react";

// Inline SVG Icons (Matching the Dark Theme Aesthetic)
const MailIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2 2h-1.5a1.5 1.5 0 0 1-1.5-1.5c0-1.07.26-2.07.72-3.03l-1.42-1.42c-.96.46-1.96.72-3.03.72h-.5a1.5 1.5 0 0 1-1.5-1.5v-.5c0-1.07.26-2.07.72-3.03l-1.42-1.42c-.96.46-1.96.72-3.03.72h-.5a1.5 1.5 0 0 1-1.5-1.5v-.5c0-1.07.26-2.07.72-3.03l-1.42-1.42c-.96.46-1.96.72-3.03.72H3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3.5a1.5 1.5 0 0 1 1.5 1.5c0 1.07-.26 2.07-.72 3.03l1.42 1.42c.96-.46 1.96-.72 3.03-.72h.5a1.5 1.5 0 0 1 1.5 1.5v.5c0 1.07-.26 2.07-.72 3.03l1.42 1.42c.96-.46 1.96-.72 3.03-.72H20a2 2 0 0 1 2 2z" />
  </svg>
);

const MapPinIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

// Contact Form Component
const ContactForm = () => {
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus("submitting");
    setTimeout(() => {
      // In a real app, you would fetch() here.
      setStatus("success");
      setTimeout(() => setStatus(""), 5000);
    }, 1500);

    setName("");
    setEmail("");
    setMessage("");
  };

  const inputClasses =
    "w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-gray-100 focus:ring-indigo-500 focus:border-indigo-500 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-100 mb-6 border-b border-indigo-600 pb-2">
        Send Us a Message
      </h2>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="John Wick"
          required
          className={inputClasses}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          placeholder="your.email@example.com"
          required
          className={inputClasses}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
          Your Message
        </label>
        <textarea
          id="message"
          rows="4"
          placeholder="Tell us about your inquiry..."
          required
          className={inputClasses + " resize-none"}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:bg-indigo-500 shadow-lg disabled:bg-indigo-800 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Submit Inquiry"}
      </button>

      {status === "success" && (
        <p className="text-green-400 text-center font-semibold mt-4">
          ✓ Thank you! Your message has been sent successfully. <br />
          We'll reach out to you soon
        </p>
      )}
    </form>
  );
};

// Contact Info Component
const ContactInfo = () => (
  <div className="space-y-8 p-6 lg:p-10 bg-gray-800 rounded-2xl shadow-2xl h-full">
    <h2 className="text-3xl font-bold text-gray-100 mb-8 border-b border-gray-600 pb-2">
      Contact Details
    </h2>

    <p className="text-gray-300 leading-relaxed">
      We are here to help you with any questions about our products, orders, or support.
      Reach out to us through the form or using the information below.
    </p>

    {/* Info Items */}
    <div className="space-y-6">
      <div className="flex items-start space-x-4">
        <MailIcon className="h-6 w-6 text-indigo-400 mt-1 flex-shrink-0" />
        <div>
          <h3 className="text-lg font-semibold text-gray-100">Email Support</h3>
          <a
            href="mailto:support@modernshop.com"
            className="text-gray-400 hover:text-indigo-400 transition"
          >
            support@novashop.com
          </a>
        </div>
      </div>

      <div className="flex items-start space-x-4">
        <PhoneIcon className="h-6 w-6 text-indigo-400 mt-1 flex-shrink-0" />
        <div>
          <h3 className="text-lg font-semibold text-gray-100">Phone Hotline</h3>
          <a
            href="tel:+919876543210"
            className="text-gray-400 hover:text-indigo-400 transition"
          >
            +91 704 293 0752
          </a>
        </div>
      </div>

      <div className="flex items-start space-x-4">
        <MapPinIcon className="h-6 w-6 text-indigo-400 mt-1 flex-shrink-0" />
        <div>
          <h3 className="text-lg font-semibold text-gray-100">Our Headquarters</h3>
          <p className="text-gray-400">
            Shahdra <br />
            New Delhi ,India
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Main Contact Page Component
export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-extrabold text-gray-100 mb-4 tracking-tight text-center">
          Get In Touch
        </h1>
        <p className="text-xl text-gray-400 mb-12 text-center max-w-2xl mx-auto">
          We value your feedback and inquiries. Our team is dedicated to providing swift
          and helpful responses.
        </p>

        {/* Two-Column Layout for Desktop, Stacked for Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Contact Form */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl">
            <ContactForm />
          </div>

          {/* Right Column: Contact Info */}
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
