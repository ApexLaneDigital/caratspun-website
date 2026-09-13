import { collection, query, where, getDocs, doc, getDoc, orderBy, limit } from 'firebase/firestore';
import { db } from './client';
import type { Product, Collection } from '@/types';

/**
 * Fetches products from Firestore. 
 * Supports basic filtering by category, material, gender, etc.
 */
export async function getProducts(filters?: any): Promise<Product[]> {
  const productsRef = collection(db, 'products');
  let q = query(productsRef, where('status', '==', 'active'));

  if (filters?.categoryId) {
    q = query(q, where('categoryId', '==', filters.categoryId));
  }
  if (filters?.gender) {
    q = query(q, where('gender', '==', filters.gender));
  }

  // Note: Compound queries with inequalities require composite indexes in Firestore
  
  const querySnapshot = await getDocs(q);
  const products: Product[] = [];
  querySnapshot.forEach((doc) => {
    products.push(doc.data() as Product);
  });
  
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const productsRef = collection(db, 'products');
  const q = query(productsRef, where('slug', '==', slug), limit(1));
  const querySnapshot = await getDocs(q);
  
  if (querySnapshot.empty) {
    return null;
  }
  
  return querySnapshot.docs[0]?.data() as Product;
}

export async function getCollections(): Promise<Collection[]> {
  const collectionsRef = collection(db, 'collections');
  const q = query(collectionsRef, orderBy('order', 'asc'));
  const querySnapshot = await getDocs(q);
  
  const collections: Collection[] = [];
  querySnapshot.forEach((doc) => {
    collections.push(doc.data() as Collection);
  });
  
  return collections;
}
