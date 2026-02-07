// src/components/product/ProductCardSkeleton.tsx

export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-200 h-48 w-full" /> {/* Image skeleton */}
      <div className="p-4 space-y-3">
        <div className="bg-gray-200 h-6 w-3/4 rounded" /> {/* Title */}
        <div className="bg-gray-200 h-4 w-1/2 rounded" /> {/* Price */}
        <div className="bg-gray-200 h-4 w-1/4 rounded" /> {/* Rating */}
      </div>
    </div>
  );
}
