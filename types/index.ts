// export interface User {
//   id: string;
//   email: string;
//   role: "admin" | "seller" | "buyer";
//   // Add more fields as needed
// }

// export interface Product {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   images: string[]; // ImageKit URLs
//   category: string;
//   stock: number;
//   sellerId: string;
//   rating: number;
//   createdAt: Date;
// }

// export interface Order {
//   id: string;
//   buyerId: string;
//   sellerId: string;
//   products: { productId: string; quantity: number }[];
//   total: number;
//   status: "pending" | "paid" | "shipped" | "delivered";
//   createdAt: Date;
// }

// export interface Review {
//   id: string;
//   productId: string;
//   buyerId: string;
//   rating: number;
//   comment: string;
//   verified: boolean;
// }

// export interface Coupon {
//   id: string;
//   code: string;
//   discountType: "percentage" | "fixed";
//   discountValue: number;
//   expiryDate: Date;
//   usageLimit: number;
//   usedCount: number;
//   active: boolean;
// }

// export interface Wishlist {
//   id: string;
//   userId: string;
//   productIds: string[];
// }



// src/types/index.ts
export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  createdAt: Date;
}