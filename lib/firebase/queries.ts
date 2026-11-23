import { collection, query, where, getDocs, doc, getDoc, orderBy, limit } from 'firebase/firestore';
import { db } from './client';
import type { Product, Collection } from '@/types';
import { FALLBACK_PRODUCTS, FALLBACK_COLLECTIONS } from '@/lib/catalog-fallback';

export * from '@/lib/orders/queries';
export * from '@/lib/firebase/addresses';


/**
 * Fetches products from Firestore with fallback to FALLBACK_PRODUCTS.
 * Supports basic filtering by category, material, gender, etc.
 */
export async function getProducts(filters?: any): Promise<Product[]> {
  try {
    const productsRef = collection(db, 'products');
    let q = query(productsRef, where('status', '==', 'active'));

    if (filters?.categoryId) {
      q = query(q, where('categoryId', '==', filters.categoryId));
    }
    if (filters?.gender) {
      q = query(q, where('gender', '==', filters.gender));
    }

    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const products: Product[] = [];
      querySnapshot.forEach((doc) => {
        products.push(doc.data() as Product);
      });
      return products;
    }
  } catch (err) {
    console.warn('[firebase/queries] getProducts fell back to local catalog:', err);
  }

  // Graceful fallback to catalog
  let fallback = [...FALLBACK_PRODUCTS];
  if (filters?.categoryId) {
    fallback = fallback.filter((p) => p.categoryId === filters.categoryId);
  }
  if (filters?.gender) {
    fallback = fallback.filter((p) => p.gender === filters.gender);
  }
  return fallback;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const productsRef = collection(db, 'products');
    const q = query(productsRef, where('slug', '==', slug), limit(1));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      return querySnapshot.docs[0]?.data() as Product;
    }
  } catch (err) {
    console.warn('[firebase/queries] getProductBySlug fallback:', err);
  }

  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const collectionsRef = collection(db, 'collections');
    const q = query(collectionsRef, orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const collections: Collection[] = [];
      querySnapshot.forEach((doc) => {
        collections.push(doc.data() as Collection);
      });
      return collections;
    }
  } catch (err) {
    console.warn('[firebase/queries] getCollections fallback:', err);
  }

  return FALLBACK_COLLECTIONS;
}
