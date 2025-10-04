"use client";

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
// import { formatINR } from "@/utils/currency"; // Optional: helper for currency formatting
import { removeCart, addCart, clearCart } from "@/store/cartSlice";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const [status, setStatus] = useState("");
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      // In a real app, you would fetch() here.
      setStatus("success");
      dispatch(clearCart()); // Empty the cart
      setTimeout(() => {
        setStatus("");
        router.push("/");
      }, 3000);
    }, 1500);
  }

  return (
    <div className="w-full mx-auto p-6 md:p-12 text-white bg-gray-800">
      <h1 className="text-4xl font-bold mb-8 text-center text-indigo-400">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* 🛒 Cart Summary */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-300">Your Cart</h2>
          {cartItems.length === 0 ? (
            <p className="text-gray-400">Your cart is empty.</p>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b border-gray-700 pb-4"
                >
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-400">
                      ₹{item.price} x {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => dispatch(removeCart(item))}
                      className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => dispatch(addCart(item))}
                      className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
              <div className="text-right pt-4 border-t border-gray-700 mt-4">
                <p className="text-lg font-bold">Total: ₹{totalPrice}</p>
              </div>
            </div>
          )}
        </div>

        {/* 📋 Billing Form */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-indigo-300">Billing Details</h2>
          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-1">
                Full Name <span className="text-red-500 ">*</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">
                Email <span className="text-red-500 ">*</span>
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">
                Shipping Address <span className="text-red-500 ">*</span>
              </label>
              <input
                type="text"
                placeholder="123 Main Street"
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">City</label>
              <input
                type="text"
                placeholder="Mumbai"
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">
                Postal Code <span className="text-red-500 ">*</span>
              </label>
              <input
                type="text"
                placeholder="400001"
                required
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold transition-all"
            >
              {status === "submitting" ? "Please Wait..." : "Proceed to checkout"}
            </button>
            {status === "success" && (
              <p className="text-green-400 text-center font-semibold mt-4">
                ✓ Thank you for shopping.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
