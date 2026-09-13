// GoldenCraft - Guide / Education Types

export type GuideCategory =
  | "diamond"
  | "gold"
  | "gemstone"
  | "silver"
  | "general";

export interface GuideSection {
  id: string;
  heading: string;
  body: string;
  image?: string;
  videoUrl?: string;
  /** Presentation style for the section */
  type: "text" | "visual" | "interactive";
}

export interface Guide {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: GuideCategory;
  coverImage: string;
  sections: GuideSection[];
  /** Estimated reading time in minutes */
  readingTime?: number;
  featured: boolean;
  seo: {
    title: string;
    description: string;
  };
  publishedAt: string;
  updatedAt: string;
}
