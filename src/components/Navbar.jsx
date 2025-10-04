"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

// Component for the Pure Tailwind Animated Link
const TailwindAnimatedLink = ({ href, children, onClick }) => {
  return (
    <Link href={href} onClick={onClick}>
      <motion.div
        // Use a motion-enabled anchor to combine Tailwind hover with framer easing on mount
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className=" relative text-gray-200 hover:text-indigo-400 transition-colors duration-300 text-base font-medium py-2 group"
      >
        {children}

        {/* Underline element - still handled by Tailwind pseudo styles */}
        <span
          className="absolute left-0 bottom-0 h-[2px] w-full bg-indigo-400 transform scale-x-0 transition-transform duration-300 ease-out 
                     group-hover:scale-x-100 group-hover:origin-left"
          style={{ transformOrigin: "left" }}
        />
      </motion.div>
    </Link>
  );
};

// Main Navbar Component
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    // Nav Container: Dark background, light shadow, sticky positioning
    <div className="relative">
      <motion.nav
        className="sticky top-0 z-50 bg-gray-900 bg-opacity-95 backdrop-blur-sm shadow-xl px-6 md:px-12 py-3 flex items-center justify-between border-b border-gray-700"
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-2xl font-extrabold tracking-tight text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <span className="text-3xl">🛍️</span>
          <span>NovaShop</span>
        </Link>

        {/* Navigation Links and Actions */}
        <div className="flex items-center space-x-8">
          {/* Primary Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Using the new TailwindAnimatedLink component */}
            <TailwindAnimatedLink href="/">Home</TailwindAnimatedLink>
            <TailwindAnimatedLink href="/product">Shop</TailwindAnimatedLink>
            <TailwindAnimatedLink href="/contact">Contact</TailwindAnimatedLink>
          </div>

          {/* Action Items: Cart & Auth */}
          <div className="flex items-center space-x-4">
            {/* Cart Icon */}
            <Link href="/cart" className="relative p-2">
              <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                className="text-gray-200 hover:text-indigo-400 transition-colors rounded-full hover:bg-gray-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {totalCartItems}
                </span>
              </motion.div>
            </Link>

            {/* Call-to-Action (CTA) Button with a Scale effect */}
            <Link href="/" className="hidden md:block">
              <motion.div
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-lg"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.2 }}
              >
                Sign In
              </motion.div>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-200 hover:text-indigo-400"
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12" // Close (X) icon
                      : "M4 6h16M4 12h16M4 18h16" // Hamburger icon
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-gray-800 shadow-lg rounded-b-lg p-4 transition-all duration-300 ease-in-out z-40">
          <div className="flex flex-col items-center space-y-4">
            <TailwindAnimatedLink href="/" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </TailwindAnimatedLink>
            <TailwindAnimatedLink
              href="/product"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Shop
            </TailwindAnimatedLink>
            <TailwindAnimatedLink
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </TailwindAnimatedLink>
            <Link
              href="/"
              className="w-full text-center bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-lg hover:bg-indigo-500 transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
