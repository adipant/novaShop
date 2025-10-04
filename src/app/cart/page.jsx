"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react"; // Added import for React
import { useDispatch, useSelector } from "react-redux";
import { addCart, removeCart, removeAllCart } from "@/store/cartSlice";

export default function CartPage() {
  // Dummy cart items (replace with real data or Redux state)
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const shipping = 60.0; // Fixed shipping cost
  const total = subtotal + shipping;

  return (
    // Updated container: slightly darker background, more padding
    <div className="min-h-screen bg-gray-800 p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-200 mb-10 border-b pb-2">
          Your Shopping Cart ( {cartItems.length} Items )
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-gray-200 text-center py-10">
            Your cart is empty.{" "}
            <Link
              href="/shop"
              className="text-indigo-600 hover:text-indigo-500 font-semibold"
            >
              Start shopping
            </Link>
            !
          </p>
        ) : (
          // Two-Column Layout for Cart Items and Summary
          <div className="flex flex-col lg:flex-row gap-10 ">
            {/* LEFT COLUMN: Cart Items List (8/12 width on desktop) */}
            <div className="lg:w-8/12 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  // Item styling: elevated, clean white background, border
                  className="flex flex-col md:flex-row items-center justify-between bg-gray-800 p-4 md:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-indigo-200"
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    {/* Product Image */}
                    <Image
                      src={item.img}
                      alt={item.name}
                      width={120}
                      height={110}
                      // Image styling: rounded, subtle background
                      className="rounded-lg object-cover  p-1"
                    />

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-bold text-gray-200 truncate">
                        {item.name}
                      </h2>
                      <span className="text-md font-semibold text-indigo-500">
                        <p>
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: "INR",
                          }).format(item.price)}
                        </p>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-start">
                    {/* Quantity controls: Clean, high-contrast buttons */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => dispatch(removeCart(item))}
                        className="text-lg font-bold w-10 h-10 bg-red-500 hover:bg-red-700 text-gray-100 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-medium text-xl text-gray-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => dispatch(addCart(item))}
                        className="text-lg font-bold w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-gray-100 transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total Price */}
                    <p className="w-24 text-right text-lg font-bold text-gray-200 hidden md:block">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>

                    {/* Remove Button (Icon only) */}
                    <button
                      onClick={() => dispatch(removeAllCart(item))}
                      className="text-red-400 hover:text-red-700 p-2 rounded-full hover:bg-red-200 transition-colors ml-4"
                      aria-label="Remove item"
                    >
                      {/* SVG Trash Icon */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 10-2 0v6a1 1 0 102 0V8z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN: Cart Summary (4/12 width on desktop) */}
            <div className="lg:w-4/12">
              <div className="bg-gray-800 p-6 rounded-xl shadow-2xl sticky top-24 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-100 mb-6 border-b pb-3">
                  Order Summary
                </h2>

                {/* Subtotal */}
                <div className="flex justify-between text-lg text-gray-200 mb-3">
                  <span>Subtotal:</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between text-lg text-gray-200 mb-5">
                  <span>Shipping:</span>
                  <span className="font-medium">
                    {shipping > 0 ? `₹${shipping.toFixed(2)}` : "Free"}
                  </span>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center border-t border-gray-400 pt-4">
                  <p className="text-xl font-bold text-gray-200">Order Total:</p>
                  <p className="text-2xl font-extrabold text-indigo-600">
                    ₹{total.toFixed(2)}
                  </p>
                </div>

                {/* Checkout Button: Prominent CTA */}
                <Link
                  href="/checkout"
                  // Styling: Full width, bold color, scale effect on hover
                  className="mt-6 w-full flex justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.01] shadow-md shadow-indigo-200"
                >
                  Secure Checkout
                </Link>

                {/* Continue Shopping Link */}
                <Link
                  href="/product"
                  className="mt-4 w-full block text-center text-sm text-indigo-600 hover:text-indigo-500 font-medium"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
