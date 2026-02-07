// src/components/footer/Footer.tsx
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo-800 text-gray-300 py-12 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div>
            <Link href="/" className="text-2xl font-bold text-amber-400">
              EShop
            </Link>
            <p className="mt-4 text-sm">
              Multi-vendor e-commerce platform connecting buyers and sellers
              with secure, AI-powered shopping.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold text-white mb-4">Quick Links</h5>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="hover:text-white">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h5 className="font-semibold text-white mb-4">Account</h5>
            <ul className="space-y-2">
              <li>
                <Link href="/auth/sign-in" className="hover:text-white">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/auth/sign-up" className="hover:text-white">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white">
                  Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h5 className="font-semibold text-white mb-4">Follow Us</h5>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="hover:text-white">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" className="hover:text-white">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://instagram.com" className="hover:text-white">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com" className="hover:text-white">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-indigo-700 pt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} EShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
