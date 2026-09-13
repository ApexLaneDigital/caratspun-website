// GoldenCraft - Collection Types

export type CollectionTheme = "light" | "dark" | "editorial";

export interface CollectionSEO {
  title: string;
  description: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  heroImage: string;
  tagline: string;
  description: string;
  story: {
    title: string;
    body: string;
  };
  /** Array of Product IDs */
  products: string[];
  theme: CollectionTheme;
  featured: boolean;
  order: number;
  seo: CollectionSEO;
  createdAt: string;
  updatedAt: string;
}
