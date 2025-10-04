"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-300 py-10 px-6"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <hr className="text-gray-500" />
      <div className="mt-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start ">
        {/* Links Section */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-white">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/product" className="hover:text-white transition">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Subscribe Section */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-white">Subscribe</h2>
          <p className="mb-3 text-sm text-gray-400">Get offers, updates, and more.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md bg-gray-800 text-gray-200 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-r-md transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Social Icons */}
        <div className="md:ml-30 lg:ml-50">
          <h2 className="text-xl font-bold mb-4 text-white">Follow Us</h2>
          <div className="flex space-x-4">
            {/* Twitter */}
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3.1a9.864 9.864 0 0 1-3.127 1.196 4.924 4.924 0 0 0-8.388 4.482A13.978 13.978 0 0 1 1.671 3.149a4.917 4.917 0 0 0-.666 2.475c0 1.708.869 3.215 2.188 4.099a4.904 4.904 0 0 1-2.229-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.903 4.903 0 0 1-2.224.084 4.928 4.928 0 0 0 4.6 3.417 9.867 9.867 0 0 1-6.102 2.104c-.396 0-.787-.023-1.175-.069a13.945 13.945 0 0 0 7.548 2.212c9.055 0 14.004-7.496 14.004-13.986 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z" />
              </svg>
            </Link>
            {/* Facebook */}
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.406.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.796.143v3.24h-1.918c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.406 24 22.674V1.326C24 .593 23.406 0 22.675 0z" />
              </svg>
            </Link>
            {/* Instagram */}
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.32 3.608 1.296.975.976 1.234 2.243 1.296 3.609.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.062 1.366-.32 2.633-1.296 3.609-.976.975-2.243 1.234-3.609 1.296-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.366-.062-2.633-.32-3.609-1.296-.975-.976-1.234-2.243-1.296-3.609C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.849c.062-1.366.32-2.633 1.296-3.609.976-.975 2.243-1.234 3.609-1.296C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.012 7.052.07 5.72.13 4.462.387 3.388 1.462 2.313 2.538 2.057 3.795 1.997 5.127.94 6.406.928 6.815.928 12c0 5.185.012 5.594.07 6.874.06 1.332.317 2.589 1.392 3.664 1.075 1.075 2.332 1.332 3.664 1.392 1.28.058 1.689.07 6.874.07s5.594-.012 6.874-.07c1.332-.06 2.589-.317 3.664-1.392 1.075-1.075 1.332-2.332 1.392-3.664.058-1.28.07-1.689.07-6.874s-.012-5.594-.07-6.874c-.06-1.332-.317-2.589-1.392-3.664C20.589.387 19.332.13 18 .07 16.72.012 16.311 0 12 0zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} NovaShop. All rights reserved.
      </div>
    </motion.footer>
  );
}
