// src/components/home/TestimonialsSection.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Frequent Shopper",
    content:
      "Amazing selection and fast delivery! The multi-vendor setup makes finding unique items easy.",
    rating: 5,
    image: "https://via.placeholder.com/100?text=JD",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Seller",
    content:
      "As a seller, the dashboard is intuitive, and AI product generation saves me time.",
    rating: 4.5,
    image: "https://via.placeholder.com/100?text=JS",
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Buyer",
    content: "Secure payments and great customer support. Highly recommend!",
    rating: 5,
    image: "https://via.placeholder.com/100?text=AJ",
  },
  // Add more as needed
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000); // Auto-slide every 6s
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section className="bg-gray-100 py-12 rounded-xl">
      <h2 className="mb-8 text-3xl font-bold text-center text-gray-900">
        What Our Customers Say
      </h2>
      <div className="relative max-w-4xl mx-auto px-4">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="min-w-full flex justify-center"
            >
              <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="mx-auto h-16 w-16 rounded-full mb-4"
                />
                <p className="text-gray-700 italic mb-4">
                  "{testimonial.content}"
                </p>
                <div className="text-amber-500 mb-2">
                  {"★".repeat(Math.floor(testimonial.rating)) +
                    (testimonial.rating % 1 ? "½" : "")}
                </div>
                <h4 className="font-semibold text-gray-900">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-indigo-700 hover:bg-white/80"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full text-indigo-700 hover:bg-white/80"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
