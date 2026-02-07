// // src/components/header/Header.tsx
// "use client"; // Client component for interactivity

// import Link from "next/link";
// import { useState } from "react";

// export default function Header() {
//   const [searchQuery, setSearchQuery] = useState("");

//   return (
//     <header className="bg-cool-accent text-white py-4 shadow-md">
//       <div className="container mx-auto px-4 flex items-center justify-between">
//         <Link href="/" className="text-2xl font-bold text-warm-primary">
//           E-Shop
//         </Link>
//         <nav className="flex space-x-6">
//           <Link href="/shop" className="hover:text-warm-accent">
//             Shop
//           </Link>
//           <Link href="/cart" className="hover:text-warm-accent">
//             Cart (0)
//           </Link>{" "}
//           {/* Update with Zustand later */}
//           <Link href="/orders" className="hover:text-warm-accent">
//             Orders
//           </Link>
//         </nav>
//         <div className="flex items-center space-x-4">
//           <input
//             type="search"
//             placeholder="Search products..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="px-4 py-2 rounded-md bg-cool-light text-neutral-text focus:outline-none focus:ring-2 focus:ring-warm-primary"
//           />
//           <button className="bg-warm-primary text-white px-4 py-2 rounded-md hover:bg-warm-accent">
//             Login
//           </button>{" "}
//           {/* Update with auth dropdown later */}
//         </div>
//       </div>
//     </header>
//   );
// }





// src/components/header/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingCart, User } from 'lucide-react'; // we'll install lucide-react next

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-indigo-700 text-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              <span className="text-amber-400">E</span>Shop
            </Link>
          </div>

          {/* Desktop Navigation + Search + Icons */}
          <div className="hidden md:flex md:items-center md:space-x-8">

            {/* Navigation links */}
            <nav className="flex space-x-8">
              <Link 
                href="/shop" 
                className="text-gray-200 hover:text-white transition-colors"
              >
                Shop
              </Link>
              <Link 
                href="/categories" 
                className="text-gray-200 hover:text-white transition-colors"
              >
                Categories
              </Link>
            </nav>

            {/* Search bar */}
            <div className="relative w-72">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white placeholder-gray-300 focus:bg-white focus:text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {/* Cart + User icons */}
            <div className="flex items-center space-x-6">
              <Link href="/cart" className="relative text-gray-200 hover:text-white">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                  0
                </span>
              </Link>

              <Link href="/account" className="text-gray-200 hover:text-white">
                <User className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-indigo-600 bg-indigo-800">
          <div className="space-y-3 px-4 py-5">
            {/* Search in mobile */}
            <div>
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-md bg-indigo-600 px-4 py-2.5 text-white placeholder-gray-300 focus:bg-white focus:text-gray-900 focus:outline-none"
              />
            </div>

            {/* Links */}
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/shop" 
                className="text-gray-200 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link 
                href="/categories" 
                className="text-gray-200 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link 
                href="/cart" 
                className="flex items-center text-gray-200 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <ShoppingCart className="mr-3 h-5 w-5" />
                Cart (0)
              </Link>
              <Link 
                href="/account" 
                className="flex items-center text-gray-200 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="mr-3 h-5 w-5" />
                Account
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}