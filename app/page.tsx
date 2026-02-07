// // src/app/page.tsx
// export default function Home() {
//   return (
//     <div>
//       <h1 className="text-4xl font-bold text-[#2563EB]">
//         Welcome to Our E-Commerce Platform
//       </h1>
//       <p className="mt-4 text-lg">Building step by step...</p>
//     </div>
//   );
// }


// src/app/page.tsx (add at top)
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'E-Shop - Discover Amazing Deals from Top Vendors',
  description: 'Multi-vendor e-commerce platform with secure payments, AI-powered product suggestions, and fast delivery. Shop electronics, fashion, home goods, and more.',
  openGraph: {
    title: 'E-Shop - Your One-Stop Multi-Vendor Marketplace',
    description: 'Explore products from multiple sellers, enjoy discounts, and get inspired.',
    url: 'https://your-domain.com',  // Replace with actual
    siteName: 'E-Shop',
    images: [
      {
        url: 'https://via.placeholder.com/1200x630?text=E-Shop+OG+Image',  // Add real OG image
        width: 1200,
        height: 630,
        alt: 'E-Shop Home',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Shop - Discover Amazing Deals',
    description: 'Shop from trusted vendors with ease.',
    images: ['https://via.placeholder.com/1200x675?text=E-Shop+Twitter+Image'],
  },
  // Add robots, canonical, etc., as needed
};

// Rest of the file remains the same



// src/app/page.tsx
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedBanners from '@/components/home/FeaturedBanners';
import HeroSection from '@/components/home/HeroSection';
import LatestProductsSection from '@/components/home/LatestProductsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';

export default function Home() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <FeaturedBanners />
      <CategoriesSection />
      <LatestProductsSection />
      <TestimonialsSection />
    </div>
  );
}