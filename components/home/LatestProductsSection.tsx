// // src/components/home/LatestProductsSection.tsx
// import ProductCardSkeleton from "@/components/product/ProductCardSkeleton"; // Create next
// import ProductCard from "@/components/product/ProductCard"; // Placeholder for real card

// // For now, simulate loading with skeletons; later use TanStack Query
// const isLoading = true; // Change to false or use hook later
// const products = []; // Empty for skeletons

// export default function LatestProductsSection() {
//   return (
//     <section>
//       <h2 className="mb-8 text-3xl font-bold text-gray-900">Latest Products</h2>
//       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {isLoading
//           ? Array.from({ length: 8 }).map((_, i) => (
//               <ProductCardSkeleton key={i} />
//             ))
//           : products.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//       </div>
//     </section>
//   );
// }







// src/components/home/LatestProductsSection.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchLatestProducts } from '@/lib/api/fetchData';
import ProductCard from '@/components/product/ProductCard';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';

export default function LatestProductsSection() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['latestProducts'],
    queryFn: fetchLatestProducts,
  });

  if (error) {
    return <div className="text-red-500 text-center">Error loading products: {error.message}</div>;
  }

  return (
    <section>
      <h2 className="mb-8 text-3xl font-bold text-gray-900">Latest Products</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : products?.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}