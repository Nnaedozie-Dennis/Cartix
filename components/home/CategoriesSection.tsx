// // src/components/home/CategoriesSection.tsx

// const categories = [
//   {
//     name: "Electronics",
//     slug: "electronics",
//     image: "/placeholder-category-electronics.jpg",
//   },
//   {
//     name: "Fashion",
//     slug: "fashion",
//     image: "/placeholder-category-fashion.jpg",
//   },
//   {
//     name: "Home & Kitchen",
//     slug: "home-kitchen",
//     image: "/placeholder-category-home.jpg",
//   },
//   { name: "Books", slug: "books", image: "/placeholder-category-books.jpg" },
//   // Add more as needed
// ];

// export default function CategoriesSection() {
//   return (
//     <section>
//       <h2 className="mb-8 text-3xl font-bold text-gray-900">
//         Featured Categories
//       </h2>
//       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//         {categories.map((category) => (
//           <a
//             key={category.slug}
//             href={`/shop?category=${category.slug}`}
//             className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
//           >
//             <img
//               src={category.image}
//               alt={category.name}
//               className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
//             />
//             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//               <h3 className="text-lg font-semibold text-white">
//                 {category.name}
//               </h3>
//             </div>
//           </a>
//         ))}
//       </div>
//     </section>
//   );
// }





// src/components/home/CategoriesSection.tsx
'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '@/lib/api/fetchData';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';  // Reuse for categories too

export default function CategoriesSection() {
  const { data: categories, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  if (error) {
    return <div className="text-red-500 text-center">Error loading categories: {error.message}</div>;
  }

  return (
    <section>
      <h2 className="mb-8 text-3xl font-bold text-gray-900">Featured Categories</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : categories?.map((category) => (
              <a 
                key={category.id}
                href={`/shop?category=${category.slug}`}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                </div>
              </a>
            ))}
      </div>
    </section>
  );
}