// GoldenCraft - Product Types

export type GoldPurity = "14K" | "18K" | "22K" | "24K";
export type MetalColor = "yellow" | "white" | "rose";
export type PrimaryMetal = "gold" | "silver" | "platinum" | "mixed";
export type Gender = "women" | "men" | "unisex" | "kids";
export type ProductStatus = "draft" | "active" | "archived";

export interface Material {
  primaryMetal: PrimaryMetal;
  goldPurity?: GoldPurity;
  metalColor?: MetalColor;
  metalWeight?: number;
}

export interface Gemstone {
  type: string;
  name: string;
  origin?: string;
  treatment?: string;
  weight?: number;
  unit?: "ct" | "g";
  colour?: string;
  clarity?: string;
  hardness?: number;
}

export interface Diamond {
  carat?: number;
  cut?: string;
  colour?: string;
  clarity?: string;
  shape?: string;
  certification?: string;
  certificationNumber?: string;
  fluorescence?: string;
}

export interface Dimensions {
  length?: number;
  width?: number;
  height?: number;
  diameter?: number;
}

export interface ProductWeight {
  netWeight?: number;
  grossWeight?: number;
  unit: "g";
}

export interface ProductStorySection {
  heading: string;
  body: string;
  image?: string;
}

export interface ProductStory {
  title: string;
  description: string;
  sections: ProductStorySection[];
}

export interface ProductCertification {
  type: string;
  issuedBy?: string;
  documentUrl?: string;
  certificationNumber?: string;
}

export interface ProductSEO {
  title: string;
  description: string;
  keywords?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  categoryId: string;
  categoryName: string;
  collectionIds: string[];
  gender: Gender;
  material: Material;
  gemstones?: Gemstone[];
  diamond?: Diamond;
  dimensions?: Dimensions;
  weight?: ProductWeight;
  sizes?: string[];
  sizeGuideId?: string;
  price: number;
  compareAtPrice?: number;
  discount?: number;
  images: string[];
  hoverImage?: string;
  videos?: string[];
  story: ProductStory;
  careGuideId?: string;
  certification?: ProductCertification;
  stock: number;
  availableOnline: boolean;
  availableInStore: boolean;
  storeIds?: string[];
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  tags: string[];
  seo: ProductSEO;
  status: ProductStatus;
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilter {
  categoryId?: string;
  gender?: Gender;
  priceMin?: number;
  priceMax?: number;
  material?: PrimaryMetal;
  goldPurity?: GoldPurity;
  gemstoneType?: string;
  diamondShape?: string;
  diamondColour?: string;
  diamondClarity?: string;
  caratMin?: number;
  caratMax?: number;
  sizes?: string[];
  collectionId?: string;
  occasion?: string;
  availableOnline?: boolean;
  availableInStore?: boolean;
}

export type ProductSortOption =
  | "recommended"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "bestseller"
  | "most-loved";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  image?: string;
  parentId?: string;
  order: number;
  featured: boolean;
  productCount?: number;
}
