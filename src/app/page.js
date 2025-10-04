"use client";

import Image from "next/legacy/image";
import Head from "next/head";
import { ShoppingBag, ArrowRight, Zap, Shirt, Home } from "lucide-react"; // Using Lucide icons for a cleaner look
import { useSelector } from "react-redux";
import { products } from "@/data/products";
import { motion } from "motion/react";

import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const categories = [
    { name: "Electronics", icon: Zap },
    { name: "Apparel & Fashion", icon: Shirt },
    { name: "Home Goods", icon: Home },
  ];

  return (
    <>
      <Head>
        <title>NovaShop - Modern E-commerce</title>
      </Head>

      <main className="bg-gray-900 text-white min-h-screen">
        {/* Hero Section */}
        <motion.section
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden pt-20 pb-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
            {/* Left: Text & CTA */}
            <div className="flex-1 space-y-8 z-10 text-center md:text-left">
              <span className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                The Future of Shopping
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight font-suse-mono">
                Curated Collections in{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
                  Style & Tech
                </span>
              </h1>
              <p className="text-lg text-gray-400 max-w-xl mx-auto md:mx-0">
                Experience high-quality products and intuitive shopping. Discover
                what&apos;s new, what&apos;s trending, and what&apos;s next.
              </p>
              <button className="inline-flex items-center space-x-2 px-8 py-4 text-lg bg-indigo-600 text-white font-semibold rounded-xl shadow-2xl shadow-indigo-500/50 hover:bg-indigo-700 transition transform hover:-translate-y-0.5">
                <span>Explore Collections</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Hero Image with Modern Overlay */}
            <div className="flex-1 max-w-lg md:max-w-none w-full relative z-10">
              <div className="p-4 bg-gray-800 rounded-3xl shadow-2xl border border-gray-700/50 transition-transform duration-300 hover:scale-104">
                <Image
                  src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=500&fit=crop" // Place your image in /public
                  alt="Modern Shopping Devices"
                  width={400}
                  height={300}
                  layout="responsive"
                  priority="true"
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </motion.section>

        <hr className="max-w-7xl mx-auto border-t border-gray-800" />

        {/* Featured Products */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Trending This Week</h2>
            <div className="flex justify-center ">
              <div className="items-center w-74 md:w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 max-w-7xl mx-auto">
                {products.slice(0, 4).map((product) => {
                  const itemInCart = cartItems.find((item) => item.id === product.id);

                  return (
                    <div
                      key={product.id} // Added key for best practice
                      className="transform transition-transform duration-300 hover:scale-[1.01]"
                    >
                      <ProductCard product={product} itemInCart={itemInCart} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <hr className="max-w-7xl mx-auto border-t border-gray-800" />

        {/* Category Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">
              Shop Smarter, By Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="bg-gray-800 border border-gray-700 p-10 rounded-xl text-center cursor-pointer hover:bg-gray-700 transition transform hover:-translate-y-1 shadow-lg"
                >
                  <category.icon className="w-10 h-10 text-indigo-400 mx-auto mb-4" />
                  <p className="text-xl font-semibold text-gray-100">{category.name}</p>
                  <p className="text-sm text-gray-400 mt-1">Explore now</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
