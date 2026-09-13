'use client';

import { useEffect, useMemo, useState, useTransition, type FormEvent } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, Sparkles, X } from 'lucide-react';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { getFeaturedProducts, searchProductsByKeyword } from '@/lib/products/queries';
import type { Product } from '@/types';

const QUICK_SEARCHES = [
  'gold ring',
  'diamond earrings',
  'men bracelet',
  'necklace',
  'gemstone pendant',
  '22k gold',
];

function normalize(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [results, setResults] = useState<Product[]>([]);
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const normalizedQuery = useMemo(() => normalize(query), [query]);

  useEffect(() => {
    const initialQuery = searchParams.get('q') ?? '';
    setQuery(initialQuery);
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;

    async function loadFeatured() {
      const items = await getFeaturedProducts(8);
      if (!cancelled) {
        setFeatured(items);
      }
    }

    void loadFeatured();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const term = normalizedQuery;

    async function runSearch() {
      setLoading(true);

      if (!term) {
        setResults([]);
        setLoading(false);
        return;
      }

      const items = await searchProductsByKeyword(term);
      if (!cancelled) {
        setResults(items);
        setLoading(false);
      }
    }

    const timer = window.setTimeout(() => {
      void runSearch();
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [normalizedQuery]);

  const showResults = normalizedQuery.length > 0;
  const visibleProducts = showResults ? results : featured;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextQuery = normalize(query);
    const params = new URLSearchParams(searchParams.toString());
    if (nextQuery) {
      params.set('q', nextQuery);
    } else {
      params.delete('q');
    }

    startTransition(() => {
      router.push(params.toString() ? `${pathname}?${params.toString()}` : pathname);
    });
  };

  const clearSearch = () => {
    setQuery('');
    startTransition(() => {
      router.push(pathname);
    });
  };

  return (
    <section className="relative pb-20 pt-10">
      <div
        className="absolute inset-x-0 top-0 h-[380px] opacity-70 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at top, rgba(214, 180, 87, 0.14), transparent 45%), linear-gradient(180deg, rgba(247, 246, 242, 0.7), transparent)',
        }}
      />

      <div className="gc-container relative">
        <div className="max-w-3xl">
          <p className="gc-eyebrow mb-4">Search Jewellery</p>
          <h1 className="gc-hero-title text-balance">Find your piece</h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-7 text-[var(--gc-text-muted)]">
            Search by product name, collection, material, gemstone, diamond
            details, tags, or description. Try words like{' '}
            <span className="text-[var(--gc-text)]">gold ring</span>,{' '}
            <span className="text-[var(--gc-text)]">diamond earrings</span>, or{' '}
            <span className="text-[var(--gc-text)]">men bracelet</span>.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-3 rounded-2xl border border-[var(--gc-border)] bg-white/80 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.05)] backdrop-blur-sm sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, metal, gemstone, collection, or detail..."
              className="gc-input h-14 pl-11 pr-12 text-sm"
              aria-label="Search products"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[var(--gc-text-muted)] hover:bg-[var(--gc-surface-muted)] hover:text-[var(--gc-text)]"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
          <button type="submit" className="btn-primary h-14 px-6">
            Search
          </button>
        </form>

        <div className="mt-5 flex flex-wrap gap-2">
          {QUICK_SEARCHES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setQuery(item)}
              className="rounded-full border border-[var(--gc-border)] bg-white px-4 py-2 text-xs tracking-[0.12em] uppercase text-[var(--gc-text-muted)] transition-colors hover:border-[var(--gc-gold)] hover:text-[var(--gc-text)]"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-2 text-[0.6875rem] tracking-[0.18em] uppercase text-[var(--gc-text-muted)]">
          <Sparkles size={14} />
          {showResults
            ? loading
              ? 'Searching the catalogue'
              : `${results.length} result${results.length === 1 ? '' : 's'} for "${normalizedQuery}"`
            : 'Featured pieces to explore'}
        </div>

        <div className="mt-6">
          {showResults && !loading && results.length === 0 ? (
            <div className="rounded-2xl border border-[var(--gc-border)] bg-white p-8 text-center">
              <h2 className="text-xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                No matches found
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--gc-text-muted)]">
                Try a broader search term like a material, category, gemstone, or product style.
              </p>
            </div>
          ) : loading && showResults ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {visibleProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4}
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          )}
        </div>

        {!showResults && featured.length > 0 && (
          <p className="mt-8 text-sm text-[var(--gc-text-muted)]">
            These are a few featured products. Use the search field above to find specific pieces.
          </p>
        )}

        {isPending && (
          <span className="sr-only" aria-live="polite">
            Updating search results
          </span>
        )}
      </div>
    </section>
  );
}
