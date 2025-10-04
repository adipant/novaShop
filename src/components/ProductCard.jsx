"use client";

import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { addCart, removeCart } from "@/store/cartSlice";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProductCard({ product, itemInCart }) {
  const dispatch = useDispatch();
  // Enhanced Tailwind classes for the modern button

  // Dummy helper for rating (for a modern look)
  // const renderRating = () => (
  //   <div className="flex items-center text-yellow-400 text-sm">
  //     <span className="mr-1">★</span>
  //     <span className="font-semibold text-gray-700">4.5</span>
  //     <span className="text-gray-500 ml-1">(120)</span>
  //   </div>
  // );

  return (
    // Redesigned Container: Clean, borderless, more aggressive shadow/lift on hover

    // Assuming this is wrapped in a full ProductCard component function with props
    // NOTE: You must provide the `renderRating`, `itemInCart`, `dispatch`, `removeCart`, and `addCart` functions/variables in your complete component file.

    // Inside the ProductCard component function:

    <motion.div
      // Redesigned Container: Dark background, light border, aggressive shadow/lift on hover
      className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden group transition-all duration-500 cursor-pointer max-w-sm 
             border border-gray-700 hover:border-indigo-500"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -6, boxShadow: "0 12px 30px rgba(59,130,246,0.12)" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* Image Section: Dynamic Hover Effect */}
      <Link href={`/product/${product.id}`}>
        <div className="relative w-full h-64 overflow-hidden">
          <motion.div
            className="w-full h-full"
            initial={{ scale: 0.98 }}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src={product.img || "/placeholder.jpg"}
              alt={product.name}
              width="0"
              height="0"
              sizes="100vw"
              className="w-full h-70 transition-transform duration-500"
              priority={true}
            />
          </motion.div>

          {/* Quick Action Button (Heart Icon for Wishlist) - High contrast on dark image */}
          <button
            className="absolute top-4 right-4 p-2 bg-gray-900 bg-opacity-70 rounded-full text-gray-300 hover:text-red-500 transition-colors shadow-xl"
            aria-label={`Add ${product.name} to wishlist`}
          >
            {/* SVG Heart Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-.318-.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </Link>

      {/* Details Section */}
      <div className="p-5 md:p-6 flex flex-col justify-between">
        {/* Category & Rating */}
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest">
            {product.category || "Category"}
          </p>
          {/* Assuming renderRating component/function handles dark mode colors inside */}
          <div className="flex items-center text-yellow-400 text-sm">
            <span className="mr-1">★</span>
            <span className="font-semibold text-gray-200">4.5</span>
            <span className="text-gray-400 ml-1">(120)</span>
          </div>
        </div>

        {/* Name and Price */}
        <h3 className="text-xl font-bold text-gray-100 mb-2 truncate">{product.name}</h3>

        <p className="text-3xl font-extrabold text-indigo-400">
          {`₹${(product.price || 0).toFixed(2)}`}
        </p>

        {/* Cart Action */}
        <div className="mt-4">
          {itemInCart ? (
            // Quantity Controls for Item Already in Cart
            <div className="flex items-center justify-between bg-indigo-900 bg-opacity-50 text-indigo-200 font-semibold rounded-xl overflow-hidden shadow-inner border border-indigo-900">
              <button
                onClick={() => dispatch(removeCart(product))}
                className="px-4 py-2 text-2xl bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                −
              </button>
              <span className="px-4 py-2 text-xl">{itemInCart.quantity}</span>
              <button
                onClick={() => dispatch(addCart(product))}
                className="px-4 py-2 text-2xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
              >
                +
              </button>
            </div>
          ) : (
            // Add to Cart Button
            <button
              onClick={() => dispatch(addCart(product))}
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl shadow-lg transition-all 
                     hover:bg-indigo-500 hover:shadow-xl hover:ring-2 hover:ring-indigo-400"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
