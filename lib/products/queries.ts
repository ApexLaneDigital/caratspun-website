// Carat Spun - Firestore Product Query Functions
// All queries target the "products" collection.
// Compound queries that combine multiple where() clauses require corresponding
// composite indexes in Firestore. See firestore.indexes.json.

import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  getDoc,
  doc,
  type QueryDocumentSnapshot,
  type QueryConstraint,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase/client";
import type { Product, ProductFilter, ProductSortOption } from "@/types";
import { FALLBACK_PRODUCTS } from "@/lib/catalog-fallback";

// ─── Constants ────────────────────────────────────────────────────────────────

const COLLECTION = "products";
const DEFAULT_PAGE_SIZE = 20;
const QUERY_TIMEOUT_MS = 2000;

function withTimeout<T>(promise: Promise<T>, ms: number = QUERY_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("Firestore request timed out")), ms)
    ),
  ]);
}


// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Returns a typed data object from a Firestore doc snapshot. */
function fromSnap(snap: QueryDocumentSnapshot): Product {
  return { id: snap.id, ...snap.data() } as Product;
}

/** Maps a ProductSortOption to a Firestore orderBy constraint. */
function buildSortConstraint(sort: ProductSortOption): QueryConstraint[] {
  switch (sort) {
    case "newest":
      return [orderBy("createdAt", "desc")];
    case "price-asc":
      return [orderBy("price", "asc")];
    case "price-desc":
      return [orderBy("price", "desc")];
    case "bestseller":
      return [orderBy("bestseller", "desc"), orderBy("createdAt", "desc")];
    case "most-loved":
      return [orderBy("reviewCount", "desc"), orderBy("rating", "desc")];
    case "recommended":
    default:
      return [orderBy("featured", "desc"), orderBy("createdAt", "desc")];
  }
}

// ─── Single Product Queries ───────────────────────────────────────────────────

/**
 * Fetches a single product by its URL slug.
 * Returns  if no matching document is found.
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isFirebaseConfigured()) {
    try {
      const q = query(
        collection(db, COLLECTION),
        where("slug", "==", slug),
        where("status", "==", "active"),
        limit(1)
      );
      const snap = await withTimeout(getDocs(q));
      if (!snap.empty) {
        return fromSnap(snap.docs[0]!);
      }
    } catch (error) {
      console.warn("[products/getProductBySlug] Firestore query deferred or fell back to catalog:", error);
    }
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

/**
 * Fetches a single product by its Firestore document ID.
 * Returns null if no matching document is found.
 */
export async function getProductById(id: string): Promise<Product | null> {
  if (isFirebaseConfigured()) {
    try {
      const ref = doc(db, COLLECTION, id);
      const snap = await withTimeout(getDoc(ref));
      if (snap.exists()) {
        return { id: snap.id, ...snap.data() } as Product;
      }
    } catch (error) {
      console.warn("[products/getProductById] Firestore query deferred or fell back to catalog:", error);
    }
  }
  return FALLBACK_PRODUCTS.find((p) => p.id === id) ?? null;
}

// ─── Paginated Product Listing ────────────────────────────────────────────────

/**
 * Fetches a paginated, filtered, and sorted list of products.
 *
 * Filter constraints are built dynamically from the  argument.
 * Note: Firestore requires a composite index for each unique combination of
 * inequality filters and orderBy fields.
 *
 * @returns An object containing the products array, the last document cursor
 *          for the next page, and a  flag.
 */
export async function getProducts(
  filter?: ProductFilter,
  sort: ProductSortOption = "recommended",
  lastDoc?: QueryDocumentSnapshot | null,
  pageSize: number = DEFAULT_PAGE_SIZE
): Promise<{
  products: Product[];
  lastDoc: QueryDocumentSnapshot | null;
  hasMore: boolean;
}> {
  try {
    const constraints: QueryConstraint[] = [
      where("status", "==", "active"),
    ];

    // ── Filter constraints ──────────────────────────────────────────────────

    if (filter?.categoryId) {
      constraints.push(where("categoryId", "==", filter.categoryId));
    }
    if (filter?.collectionId) {
      constraints.push(
        where("collectionIds", "array-contains", filter.collectionId)
      );
    }
    if (filter?.gender) {
      constraints.push(where("gender", "==", filter.gender));
    }
    if (filter?.material) {
      constraints.push(where("material.primaryMetal", "==", filter.material));
    }
    if (filter?.goldPurity) {
      constraints.push(where("material.goldPurity", "==", filter.goldPurity));
    }
    if (filter?.availableOnline !== undefined) {
      constraints.push(
        where("availableOnline", "==", filter.availableOnline)
      );
    }
    if (filter?.availableInStore !== undefined) {
      constraints.push(
        where("availableInStore", "==", filter.availableInStore)
      );
    }
    if (filter?.priceMin !== undefined) {
      constraints.push(where("price", ">=", filter.priceMin));
    }
    if (filter?.priceMax !== undefined) {
      constraints.push(where("price", "<=", filter.priceMax));
    }
    if (filter?.gemstoneType) {
      constraints.push(
        where("gemstones", "array-contains", { type: filter.gemstoneType })
      );
    }
    if (filter?.diamondShape) {
      constraints.push(where("diamond.shape", "==", filter.diamondShape));
    }
    if (filter?.diamondColour) {
      constraints.push(where("diamond.colour", "==", filter.diamondColour));
    }
    if (filter?.diamondClarity) {
      constraints.push(where("diamond.clarity", "==", filter.diamondClarity));
    }
    if (filter?.occasion) {
      constraints.push(where("tags", "array-contains", filter.occasion));
    }

    // ── Sort constraints ────────────────────────────────────────────────────

    constraints.push(...buildSortConstraint(sort));

    // ── Pagination ──────────────────────────────────────────────────────────

    if (lastDoc) {
      constraints.push(startAfter(lastDoc));
    }

    // Fetch one extra document to determine whether more pages exist.
    constraints.push(limit(pageSize + 1));

    const q = query(collection(db, COLLECTION), ...constraints);
    const snap = await getDocs(q);

    const docs = snap.docs;
    const hasMore = docs.length > pageSize;
    const pageDocss = hasMore ? docs.slice(0, pageSize) : docs;

    if (pageDocss.length === 0) {
      let filtered = [...FALLBACK_PRODUCTS];
      if (filter?.categoryId) {
        filtered = filtered.filter((p) => p.categoryId === filter.categoryId);
      }
      if (filter?.gender) {
        filtered = filtered.filter((p) => p.gender === filter.gender);
      }
      if (filter?.material) {
        filtered = filtered.filter((p) => p.material.primaryMetal === filter.material);
      }
      if (filter?.collectionId) {
        filtered = filtered.filter((p) => p.collectionIds?.includes(filter.collectionId!));
      }
      return {
        products: filtered.slice(0, pageSize),
        lastDoc: null,
        hasMore: false,
      };
    }

    return {
      products: pageDocss.map(fromSnap),
      lastDoc: pageDocss.length > 0 ? pageDocss[pageDocss.length - 1]! : null,
      hasMore,
    };
  } catch (error) {
    console.error("[products/getProducts]", error);
    let filtered = [...FALLBACK_PRODUCTS];
    if (filter?.categoryId) {
      filtered = filtered.filter((p) => p.categoryId === filter.categoryId);
    }
    if (filter?.gender) {
      filtered = filtered.filter((p) => p.gender === filter.gender);
    }
    if (filter?.material) {
      filtered = filtered.filter((p) => p.material.primaryMetal === filter.material);
    }
    if (filter?.collectionId) {
      filtered = filtered.filter((p) => p.collectionIds?.includes(filter.collectionId!));
    }
    return { products: filtered.slice(0, pageSize), lastDoc: null, hasMore: false };
  }
}

// ─── Curated Listing Shortcuts ────────────────────────────────────────────────

/**
 * Returns up to  featured products, ordered by creation date.
 */
export async function getFeaturedProducts(
  limitCount: number = 12
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("featured", "==", true),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(fromSnap);
    }
  } catch (error) {
    console.error("[products/getFeaturedProducts]", error);
  }
  return FALLBACK_PRODUCTS.filter((p) => p.featured).slice(0, limitCount);
}

/**
 * Returns up to limitCount new-arrival products, ordered newest first.
 */
export async function getNewArrivals(
  limitCount: number = 12
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("newArrival", "==", true),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(fromSnap);
    }
  } catch (error) {
    console.error("[products/getNewArrivals]", error);
  }
  return FALLBACK_PRODUCTS.filter((p) => p.newArrival).slice(0, limitCount);
}

/**
 * Returns up to limitCount bestselling products.
 */
export async function getBestsellers(
  limitCount: number = 12
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("bestseller", "==", true),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(fromSnap);
    }
  } catch (error) {
    console.error("[products/getBestsellers]", error);
  }
  return FALLBACK_PRODUCTS.filter((p) => p.bestseller).slice(0, limitCount);
}

// ─── Collection & Related Products ────────────────────────────────────────────

/**
 * Returns all active products that belong to the specified collection.
 */
export async function getProductsByCollection(
  collectionId: string
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("collectionIds", "array-contains", collectionId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(fromSnap);
    }
  } catch (error) {
    console.error("[products/getProductsByCollection]", error);
  }
  return FALLBACK_PRODUCTS.filter((p) => p.collectionIds?.includes(collectionId));
}

/**
 * Returns products related to the given product.
 * Strategy:
 *  1. Same category
 *  2. Same gender
 *  3. Same primary metal
 * The source product is filtered out from results.
 */
export async function getRelatedProducts(
  product: Product,
  limitCount: number = 8
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("categoryId", "==", product.categoryId),
      where("gender", "==", product.gender),
      orderBy("createdAt", "desc"),
      limit(limitCount + 1) // +1 to account for filtering out source product
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs
        .map(fromSnap)
        .filter((p) => p.id !== product.id)
        .slice(0, limitCount);
    }
  } catch (error) {
    console.error("[products/getRelatedProducts]", error);
  }
  return FALLBACK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, limitCount);
}

// ─── Search ───────────────────────────────────────────────────────────────────

/**
 * Performs a simple prefix-based name search using Firestore range queries.
 * For production full-text search, integrate Algolia or Typesense.
 *
 * Searches product names case-sensitively from  to
 *  (Unicode high surrogate).
 */
export async function searchProducts(searchQuery: string): Promise<Product[]> {
  if (!searchQuery.trim()) return [];
  try {
    const term = searchQuery.trim();
    const end = term + "";

    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      where("name", ">=", term),
      where("name", "<=", end),
      orderBy("name", "asc"),
      limit(20)
    );
    const snap = await getDocs(q);
    return snap.docs.map(fromSnap);
  } catch (error) {
    console.error("[products/searchProducts]", error);
    return [];
  }
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getSearchableText(product: Product): string {
  const gemstoneText = (product.gemstones ?? [])
    .flatMap((gem) => [
      gem.name,
      gem.type,
      gem.origin ?? "",
      gem.treatment ?? "",
      gem.colour ?? "",
      gem.clarity ?? "",
    ])
    .join(" ");

  const searchKeywords = product.seo.keywords?.join(" ") ?? "";
  const diamondText = product.diamond
    ? [
        product.diamond.shape ?? "",
        product.diamond.cut ?? "",
        product.diamond.colour ?? "",
        product.diamond.clarity ?? "",
        product.diamond.certification ?? "",
      ].join(" ")
    : "";

  return normalizeSearchText(
    [
      product.name,
      product.shortDescription,
      product.categoryName,
      product.slug,
      product.gender,
      product.material.primaryMetal,
      product.material.goldPurity ?? "",
      product.material.metalColor ?? "",
      product.tags.join(" "),
      searchKeywords,
      gemstoneText,
      diamondText,
      product.seo.title,
      product.seo.description,
    ].join(" ")
  );
}

function scoreSearchResult(product: Product, rawQuery: string): number {
  const query = normalizeSearchText(rawQuery);
  if (!query) return 0;

  const haystack = getSearchableText(product);
  const tokens = query.split(" ").filter(Boolean);
  if (tokens.length === 0) return 0;

  const everyTokenMatches = tokens.every((token) => haystack.includes(token));
  if (!everyTokenMatches) return 0;

  let score = tokens.length * 20;
  const name = normalizeSearchText(product.name);
  const slug = normalizeSearchText(product.slug);
  const category = normalizeSearchText(product.categoryName);
  const description = normalizeSearchText(product.shortDescription);

  if (name === query) score += 120;
  else if (name.startsWith(query)) score += 100;
  else if (name.includes(query)) score += 80;

  if (slug.includes(query)) score += 60;
  if (category.includes(query)) score += 45;
  if (description.includes(query)) score += 35;

  if (product.tags.some((tag) => normalizeSearchText(tag).includes(query))) {
    score += 30;
  }

  if (
    product.gemstones?.some((gem) =>
      normalizeSearchText(`${gem.name} ${gem.type} ${gem.origin ?? ""}`).includes(query)
    )
  ) {
    score += 35;
  }

  if (
    product.diamond &&
    normalizeSearchText(
      [
        product.diamond.shape ?? "",
        product.diamond.cut ?? "",
        product.diamond.colour ?? "",
        product.diamond.clarity ?? "",
        product.diamond.certification ?? "",
      ].join(" ")
    ).includes(query)
  ) {
    score += 35;
  }

  if (normalizeSearchText(product.material.primaryMetal).includes(query)) score += 20;
  if (normalizeSearchText(product.material.goldPurity ?? "").includes(query)) score += 20;
  if (normalizeSearchText(product.material.metalColor ?? "").includes(query)) score += 10;

  return score;
}

/**
 * Returns a broader active product set that can be searched client-side.
 * This is intentionally capped to keep the search page fast.
 */
export async function getSearchableProducts(
  limitCount: number = 200
): Promise<Product[]> {
  try {
    const q = query(
      collection(db, COLLECTION),
      where("status", "==", "active"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map(fromSnap);
    }
  } catch (error) {
    console.error("[products/getSearchableProducts]", error);
  }
  return FALLBACK_PRODUCTS.slice(0, limitCount);
}

/**
 * Searches the catalogue by a free-form keyword across names, descriptions,
 * categories, materials, gemstones, diamonds, tags and SEO text.
 */
export async function searchProductsByKeyword(
  searchQuery: string,
  limitCount: number = 40
): Promise<Product[]> {
  const term = searchQuery.trim();
  if (!term) return [];

  try {
    const products = await getSearchableProducts(250);
    return products
      .map((product) => ({
        product,
        score: scoreSearchResult(product, term),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (
          new Date(b.product.createdAt).getTime() -
          new Date(a.product.createdAt).getTime()
        );
      })
      .slice(0, limitCount)
      .map(({ product }) => product);
  } catch (error) {
    console.error("[products/searchProductsByKeyword]", error);
    return [];
  }
}
