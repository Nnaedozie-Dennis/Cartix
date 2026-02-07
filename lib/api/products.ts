import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Product } from "@/types";

async function fetchProducts({
  pageParam = null,
  filters = {},
}: {
  pageParam?: any;
  filters?: any;
}) {
  let q = query(
    collection(db, "products"),
    orderBy("createdAt", "desc"),
    limit(10),
  );

  // Apply filters (category, price, etc.)
  if (filters.category) q = query(q, where("category", "==", filters.category));
  if (pageParam) q = query(q, startAfter(pageParam));

  const snapshot = await getDocs(q);
  const products = snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as Product,
  );
  const lastDoc = snapshot.docs[snapshot.docs.length - 1];
  return { products, nextPage: lastDoc };
}

// Hook for infinite pagination
export function useProducts(filters = {}) {
  return useInfiniteQuery({
    queryKey: ["products", filters],
    queryFn: ({ pageParam }) => fetchProducts({ pageParam, filters }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}
