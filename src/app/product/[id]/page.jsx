"use client";
import React from "react";
import Image from "next/image";
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { addCart, removeCart } from "@/store/cartSlice";

export default function ProductPage({ params }) {
  const dispatch = useDispatch();
  const { id } = React.use(params);
  const product = products.find((p) => p.id === Number(id)); // ✅ convert to number

  const cartItems = useSelector((state) => state.cart.cartItems);
  const itemInCart = cartItems.find((item) => item.id === product?.id);

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-800 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-gray-800 rounded-xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
        {/* Product Image */}
        <div className="relative w-full h-[400px]">
          <Image
            src={product.img}
            alt={product.name}
            // fill
            width="0"
            height="0"
            sizes="100vw"
            className="w-full h-full object-cover rounded-lg"
            priority={true}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between gap-10 bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl shadow-2xl">
  <div>
    <h1 className="text-4xl font-extrabold text-white tracking-tight">
      {product.name}
    </h1>
    <p className="text-indigo-300 text-base mt-2 uppercase tracking-wide font-medium">
      {product.category}
    </p>
    <p className="text-indigo-500 text-3xl font-bold mt-5">
      {formatINR(product.price)}
    </p>
    <p className="mt-6 text-gray-300 leading-relaxed text-lg">
      Elevate your wardrobe with this premium denim jacket — crafted for comfort
      and style. Perfect for casual outings or layering in cool weather.
    </p>
  </div>

  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
    {itemInCart ? (
      <div className="flex items-center bg-indigo-100 text-indigo-900 font-semibold rounded-lg overflow-hidden shadow-md">
        <button
          onClick={() => dispatch(removeCart(product))}
          className="px-5 py-3 text-2xl hover:bg-red-600 bg-red-500 text-white transition-all duration-200"
        >
          −
        </button>
        <span className="px-6 py-3 text-xl bg-white">{itemInCart.quantity}</span>
        <button
          onClick={() => dispatch(addCart(product))}
          className="px-5 py-3 text-2xl hover:bg-indigo-600 bg-indigo-500 text-white transition-all duration-200"
        >
          +
        </button>
      </div>
    ) : (
      <button
        onClick={() => dispatch(addCart(product))}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-200"
      >
        Add to Cart
      </button>
    )}
    
    <button className="text-indigo-400 hover:text-white hover:underline font-semibold transition-all duration-200">
      ♥ Add to Wishlist
    </button>
  </div>
</div>

      </div>
    </div>
  );
}
