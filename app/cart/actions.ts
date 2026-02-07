"use server";

import { getServerSession } from "next-auth"; // If using next-auth for session, or use auth from Firebase
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { stripe } from "@/lib/stripe/stripe";

export async function createCheckoutSession(
  cartItems: CartItem[],
  coupon?: string,
) {
  // Apply coupon logic here (fetch from Firestore, validate)
  let total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  if (coupon) {
    // Fetch coupon, apply discount, increment usedCount
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: cartItems.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    })),
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_URL}/orders/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/cart`,
  });

  // Create pending order in Firestore
  const order = {
    buyerId: currentUser.id, // From session
    products: cartItems,
    total,
    status: "pending",
    createdAt: new Date(),
  };
  const orderRef = await addDoc(collection(db, "orders"), order);

  // Inventory management: reduce stock
  for (const item of cartItems) {
    const productRef = doc(db, "products", item.productId);
    await updateDoc(productRef, { stock: increment(-item.quantity) });
  }

  return session.id;
}
