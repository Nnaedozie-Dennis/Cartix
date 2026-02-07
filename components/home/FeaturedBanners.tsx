// src/components/home/FeaturedBanners.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Reuse lucide

const banners = [
  {
    id: 1,
    title: "Winter Sale - Up to 50% Off!",
    description: "Grab the best deals on fashion and electronics.",
    image: "https://via.placeholder.com/1200x400?text=Winter+Sale",
    cta: "Shop Sale",
    link: "/shop?sale=true",
  },
  {
    id: 2,
    title: "New Arrivals in Home Decor",
    description: "Refresh your space with the latest trends.",
    image: "https://via.placeholder.com/1200x400?text=New+Arrivals",
    cta: "Explore Now",
    link: "/shop?category=home-kitchen",
  },
  {
    id: 3,
    title: "Free Shipping on Orders Over $50",
    description: "Shop now and save on delivery.",
    image: "https://via.placeholder.com/1200x400?text=Free+Shipping",
    cta: "Start Shopping",
    link: "/shop",
  },
];

export default function FeaturedBanners() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000); // Auto-slide every 5s
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % banners.length);

  return (
    <section className="relative overflow-hidden rounded-xl">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="relative min-w-full">
            <img
              src={banner.image}
              alt={banner.title}
              className="h-64 w-full object-cover md:h-96"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white text-center p-4">
              <h3 className="text-2xl font-bold md:text-4xl">{banner.title}</h3>
              <p className="mt-2 text-lg md:text-xl">{banner.description}</p>
              <a
                href={banner.link}
                className="mt-4 inline-block rounded-md bg-amber-500 px-6 py-2 font-semibold hover:bg-amber-600 transition-colors"
              >
                {banner.cta}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/50 p-2 text-indigo-700 hover:bg-white/80"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/50 p-2 text-indigo-700 hover:bg-white/80"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots indicators */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-3 w-3 rounded-full ${i === currentIndex ? "bg-amber-500" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
