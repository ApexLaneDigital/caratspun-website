// GoldenCraft - Rules-Based Product Recommendation Engine
// Scores products against a context object using weighted criteria.
// This is a pure client-side function; no network calls are made.

import type { Product, GiftFinderInput } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ScoredProduct {
  product: Product;
  /** Total weighted score between 0 and 1 */
  score: number;
  /** Human-readable list of reasons this product was recommended */
  reasons: string[];
}

export interface RecommendationContext {
  categoryId?: string;
  budgetMax?: number;
  budgetMin?: number;
  occasion?: string;
  style?: string;
  material?: string;
  gender?: string;
}

// ─── Weight Configuration ─────────────────────────────────────────────────────

const WEIGHTS = {
  categoryMatch: 0.25,
  budgetMatch: 0.25,
  occasionMatch: 0.20,
  styleMatch: 0.15,
  materialMatch: 0.10,
  popularity: 0.05,
} as const;

// ─── Occasion Tag Mapping ─────────────────────────────────────────────────────

/** Maps GiftOccasion values to product tag keywords. */
const OCCASION_TAG_MAP: Record<string, string[]> = {
  birthday: ["birthday", "celebration", "gift"],
  anniversary: ["anniversary", "love", "couple"],
  wedding: ["wedding", "bridal", "ceremony"],
  engagement: ["engagement", "proposal", "solitaire"],
  festival: ["festival", "traditional", "ethnic"],
  mothers_day: ["mothers-day", "mom", "floral"],
  fathers_day: ["fathers-day", "dad", "classic"],
  graduation: ["graduation", "milestone", "achievement"],
  baby_celebration: ["baby", "newborn", "delicate"],
  milestone: ["milestone", "achievement", "luxury"],
  no_occasion: [],
};

// ─── Style Tag Mapping ────────────────────────────────────────────────────────

/** Maps GiftStyle values to product tag keywords. */
const STYLE_TAG_MAP: Record<string, string[]> = {
  minimal: ["minimal", "simple", "everyday", "subtle"],
  classic: ["classic", "timeless", "traditional"],
  modern: ["modern", "contemporary", "geometric"],
  statement: ["statement", "bold", "chunky", "layered"],
  traditional: ["traditional", "ethnic", "heritage", "kundan", "polki"],
};

// ─── Recipient Gender Mapping ─────────────────────────────────────────────────

/** Maps GiftRecipient values to product gender filters. */
const RECIPIENT_GENDER_MAP: Record<string, string> = {
  mother: "women",
  father: "men",
  wife: "women",
  husband: "men",
  sister: "women",
  brother: "men",
  partner: "unisex",
  friend: "unisex",
  colleague: "unisex",
  yourself: "unisex",
};

// ─── Scoring Engine ───────────────────────────────────────────────────────────

/**
 * Scores a single product against the given recommendation context.
 *
 * Each criterion contributes a normalised 0–1 value multiplied by its weight.
 * The total score is the sum of all weighted sub-scores.
 *
 * @param product - The product to evaluate.
 * @param context - The recommendation context (filters / preferences).
 * @returns A ScoredProduct with a numeric score and human-readable reasons.
 */
export function scoreProduct(
  product: Product,
  context: RecommendationContext
): ScoredProduct {
  let score = 0;
  const reasons: string[] = [];

  // ── Category match (0.25) ────────────────────────────────────────────────
  if (context.categoryId) {
    if (product.categoryId === context.categoryId) {
      score += WEIGHTS.categoryMatch;
      reasons.push("Matches your selected category");
    }
  } else {
    // No category filter — treat as neutral (half weight)
    score += WEIGHTS.categoryMatch * 0.5;
  }

  // ── Budget match (0.25) ──────────────────────────────────────────────────
  const budgetMax = context.budgetMax;
  const budgetMin = context.budgetMin ?? 0;

  if (budgetMax !== undefined) {
    if (product.price <= budgetMax && product.price >= budgetMin) {
      score += WEIGHTS.budgetMatch;
      reasons.push("Within your budget");
    } else if (product.price > budgetMax) {
      // Penalise proportionally — 20% over budget = 0 score on this factor
      const overshoot = (product.price - budgetMax) / budgetMax;
      const partial = Math.max(0, 1 - overshoot * 5) * WEIGHTS.budgetMatch;
      score += partial;
    }
  } else {
    score += WEIGHTS.budgetMatch * 0.5;
  }

  // ── Occasion match (0.20) ────────────────────────────────────────────────
  if (context.occasion) {
    const tagKeywords = OCCASION_TAG_MAP[context.occasion] ?? [];
    if (tagKeywords.length > 0) {
      const productTags = product.tags.map((t) => t.toLowerCase());
      const matched = tagKeywords.filter((kw) =>
        productTags.some((t) => t.includes(kw))
      );
      if (matched.length > 0) {
        const partial =
          (matched.length / tagKeywords.length) * WEIGHTS.occasionMatch;
        score += partial;
        reasons.push();
      }
    } else {
      // no_occasion — no penalty
      score += WEIGHTS.occasionMatch * 0.5;
    }
  } else {
    score += WEIGHTS.occasionMatch * 0.5;
  }

  // ── Style match (0.15) ───────────────────────────────────────────────────
  if (context.style) {
    const styleKeywords = STYLE_TAG_MAP[context.style] ?? [];
    if (styleKeywords.length > 0) {
      const productTags = product.tags.map((t) => t.toLowerCase());
      const matched = styleKeywords.filter((kw) =>
        productTags.some((t) => t.includes(kw))
      );
      if (matched.length > 0) {
        const partial =
          (matched.length / styleKeywords.length) * WEIGHTS.styleMatch;
        score += partial;
        reasons.push();
      }
    }
  } else {
    score += WEIGHTS.styleMatch * 0.5;
  }

  // ── Material match (0.10) ────────────────────────────────────────────────
  if (context.material) {
    if (product.material.primaryMetal === context.material) {
      score += WEIGHTS.materialMatch;
      reasons.push();
    }
  } else {
    score += WEIGHTS.materialMatch * 0.5;
  }

  // ── Popularity bonus (0.05) ──────────────────────────────────────────────
  if (product.bestseller) {
    score += WEIGHTS.popularity;
    reasons.push("Bestseller");
  } else if (product.featured) {
    score += WEIGHTS.popularity * 0.6;
    reasons.push("Featured");
  } else if ((product.reviewCount ?? 0) > 50) {
    score += WEIGHTS.popularity * 0.4;
    reasons.push("Highly reviewed");
  }

  // ── Gender filter ────────────────────────────────────────────────────────
  if (context.gender) {
    if (
      product.gender !== context.gender &&
      product.gender !== "unisex"
    ) {
      // Hard discount for gender mismatch
      score *= 0.4;
    }
  }

  return { product, score: Math.min(score, 1), reasons };
}

// ─── Recommendation List Builders ─────────────────────────────────────────────

/**
 * Scores all provided products against the context, sorts by score descending,
 * and returns the top  products.
 *
 * @param products   - The candidate product pool.
 * @param context    - The recommendation context.
 * @param limitCount - Maximum number of results to return (default: 12).
 */
export function getRecommendations(
  products: Product[],
  context: RecommendationContext,
  limitCount: number = 12
): Product[] {
  if (products.length === 0) return [];

  return products
    .map((product) => scoreProduct(product, context))
    .sort((a, b) => b.score - a.score)
    .slice(0, limitCount)
    .map((sp) => sp.product);
}

/**
 * Builds recommendations specifically for the Gift Finder feature.
 * Derives a RecommendationContext from the GiftFinderInput and delegates to
 * .
 *
 * @param products - The candidate product pool.
 * @param input    - The Gift Finder form input.
 * @returns A sorted list of recommended products.
 */
export function getGiftRecommendations(
  products: Product[],
  input: GiftFinderInput
): Product[] {
  const gender = RECIPIENT_GENDER_MAP[input.recipient] ?? "unisex";

  const context: RecommendationContext = {
    budgetMax: input.budgetMax,
    occasion: input.occasion,
    style: input.style,
    gender,
  };

  return getRecommendations(products, context, 20);
}
