// src/components/home/HeroSection.tsx
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-800 py-20 text-center text-white md:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Discover Amazing Deals from Top Vendors
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-200">
          Shop high-quality products with secure payments and fast delivery.
        </p>
        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-block rounded-md bg-amber-500 px-8 py-3 font-semibold text-white hover:bg-amber-600 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
