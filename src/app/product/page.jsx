"use client";
import Image from "next/image";
import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

// function formatINR(amount) {
//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//   }).format(amount);
// }

// --- Main Shop Component ---

export default function Shop() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    []
  );

  // State for filtering, sorting, and MOBILE MENU visibility
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("name-asc");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // NEW STATE for mobile

  // Filter and Sort Logic (Unchanged)
  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    return filtered.sort((a, b) => {
      switch (sortOption) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name-asc":
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [selectedCategory, sortOption]);

  // --- Filter and Sort UI Component (Used in both Desktop and Mobile) ---
  const FilterAndSortUI = () => (
    <>
      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-200 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setIsMobileMenuOpen(false); // Close menu after selection on mobile
              }}
              className={`block w-full text-left py-2 px-3 rounded-lg transition-colors ${
                selectedCategory === category
                  ? "bg-indigo-600 text-white shadow-md font-bold"
                  : "text-gray-200 hover:bg-gray-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div>
        <hr className="mb-2 border-gray-600" />
        <h3 className="font-semibold text-lg text-gray-200 mb-3">Sort By</h3>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full border border-indigo-300 rounded-lg p-2.5 font-bold bg-indigo-600 text-gray-100 focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
        >
          <option className="font-bold" value="name-asc">
            Name (A-Z)
          </option>
          <option className="font-bold" value="price-low">
            Price (Low to High)
          </option>
          <option className="font-bold" value="price-high">
            Price (High to Low)
          </option>
        </select>
      </div>
    </>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold text-gray-100 mb-4 tracking-tight">
          Explore Our Collection 🛍️
        </h1>
        <p className="text-xl text-gray-300 mb-6">
          Curated selection of the finest goods, just for you.
        </p>

        {/* --- MOBILE: Filter/Sort Button & Count --- */}
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <div className="text-gray-400">Showing {filteredProducts.length} products</div>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="flex items-center space-x-2 bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition"
            aria-controls="mobile-filter-menu"
            aria-expanded={isMobileMenuOpen}
          >
            {/* Filter Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                clipRule="evenodd"
              />
            </svg>
            <span>Filter & Sort</span>
          </button>
        </div>

        {/* --- Main Two-Column Layout --- */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* 1. DESKTOP ONLY: Sidebar (Filtering & Sorting) */}
          <aside className="hidden lg:block lg:w-1/4 p-6 bg-gray-700 rounded-xl shadow-lg sticky top-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-gray-200 border-b pb-2">
              Filter & Sort
            </h2>
            <FilterAndSortUI />
          </aside>

          {/* 2. RIGHT COLUMN: Product Grid */}
          <main className="lg:w-3/4">
            {/* Desktop Count */}
            <div className="mb-6 text-gray-400 hidden lg:block">
              <h1 className="font-bold text-gray-300">
                Showing <span>{filteredProducts.length}</span> of{" "}
                <span>{products.length}</span> products
              </h1>
            </div>

            <div className="flex justify-center">
              <div className="items-center w-74 md:w-full grid grid-cols-1  md:grid-cols-3 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => {
                  const itemInCart = cartItems.find((item) => item.id === product.id);

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <ProductCard product={product} itemInCart={itemInCart} />
                    </div>
                  );
                })}
              </div>
            </div>
            {filteredProducts.length === 0 && (
              <p className="text-gray-500 text-center py-12 text-xl">
                No products found in this category.
              </p>
            )}
          </main>
        </div>
      </div>

      {/* --- MOBILE FILTER MODAL/DRAWER --- */}
      {isMobileMenuOpen && (
        <div
          id="mobile-filter-menu"
          className="fixed inset-0 z-50 transition-all duration-300"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-gray-900 bg-opacity-80 transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div className="fixed top-0 left-0 w-full max-w-sm h-full bg-gray-800 shadow-2xl overflow-y-auto transform transition-transform duration-300 ease-in-out p-6">
            <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-3">
              <h2 className="text-2xl font-bold text-gray-100">Filter & Sort</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white p-2"
                aria-label="Close menu"
              >
                {/* Close Icon (X) */}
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <FilterAndSortUI />

            {/* <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-indigo-700 transition"
            >
              Apply Filters & Close
            </button> */}
          </div>
        </div>
      )}
    </div>
  );
}
