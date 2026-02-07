// src/components/product/ProductCard.tsx

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    rating: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <a
      href={`/products/${product.id}`}
      className="group rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="text-indigo-600 font-bold">${product.price.toFixed(2)}</p>
        <div className="text-amber-500">★ {product.rating}</div>
      </div>
    </a>
  );
}
