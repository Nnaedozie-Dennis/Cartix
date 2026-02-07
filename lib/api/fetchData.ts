// src/lib/api/fetchData.ts
// Mock data for categories
export async function fetchCategories() {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay
  return [
    {
      id: "1",
      name: "Electronics",
      slug: "electronics",
      image: "https://via.placeholder.com/400x300?text=Electronics",
    },
    {
      id: "2",
      name: "Fashion",
      slug: "fashion",
      image: "https://via.placeholder.com/400x300?text=Fashion",
    },
    {
      id: "3",
      name: "Home & Kitchen",
      slug: "home-kitchen",
      image: "https://via.placeholder.com/400x300?text=Home",
    },
    {
      id: "4",
      name: "Books",
      slug: "books",
      image: "https://via.placeholder.com/400x300?text=Books",
    },
  ];
}

// Mock data for latest products (sorted by createdAt)
export async function fetchLatestProducts() {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay
  return [
    {
      id: "p1",
      name: "Wireless Headphones",
      price: 99.99,
      image: "https://via.placeholder.com/300x300?text=Headphones",
      rating: 4.5,
      createdAt: new Date(),
    },
    {
      id: "p2",
      name: "Summer Dress",
      price: 49.99,
      image: "https://via.placeholder.com/300x300?text=Dress",
      rating: 4.2,
      createdAt: new Date(),
    },
    {
      id: "p3",
      name: "Blender",
      price: 29.99,
      image: "https://via.placeholder.com/300x300?text=Blender",
      rating: 4.0,
      createdAt: new Date(),
    },
    {
      id: "p4",
      name: "Sci-Fi Novel",
      price: 19.99,
      image: "https://via.placeholder.com/300x300?text=Book",
      rating: 4.8,
      createdAt: new Date(),
    },
    // Add more for grid
    {
      id: "p5",
      name: "Smartphone",
      price: 599.99,
      image: "https://via.placeholder.com/300x300?text=Phone",
      rating: 4.7,
      createdAt: new Date(),
    },
    {
      id: "p6",
      name: "Sneakers",
      price: 79.99,
      image: "https://via.placeholder.com/300x300?text=Sneakers",
      rating: 4.3,
      createdAt: new Date(),
    },
    {
      id: "p7",
      name: "Coffee Maker",
      price: 89.99,
      image: "https://via.placeholder.com/300x300?text=Coffee",
      rating: 4.4,
      createdAt: new Date(),
    },
    {
      id: "p8",
      name: "Cookbook",
      price: 24.99,
      image: "https://via.placeholder.com/300x300?text=Cookbook",
      rating: 4.6,
      createdAt: new Date(),
    },
  ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()); // Mock sort by latest
}
