'use client';

// Caratspun — ShopClient (Client Component)
// Handles: filter sidebar, sort bar, mobile filter drawer, product grid (skeleton).

import { useState, useCallback, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  LayoutGrid,
  List,
  Check,
} from 'lucide-react';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { getProducts } from '@/lib/products/queries';
import { FALLBACK_PRODUCTS } from '@/lib/catalog-fallback';
import type { Product, ProductFilter } from '@/types';
import type { ProductSortOption } from '@/types';

// ─────────────────────────────────────────────
// Filter definitions
// ─────────────────────────────────────────────

type FilterKey =
  | 'category'
  | 'material'
  | 'goldPurity'
  | 'gender'
  | 'priceRange'
  | 'special';

interface FilterGroup {
  key: FilterKey;
  label: string;
  options: { value: string; label: string }[];
}

const FILTER_GROUPS: FilterGroup[] = [
  {
    key: 'category',
    label: 'Category',
    options: [
      { value: 'all', label: 'All' },
      { value: 'rings', label: 'Rings' },
      { value: 'earrings', label: 'Earrings' },
      { value: 'necklaces', label: 'Necklaces' },
      { value: 'bracelets', label: 'Bracelets' },
      { value: 'bangles', label: 'Bangles' },
      { value: 'chains', label: 'Chains' },
      { value: 'pendants', label: 'Pendants' },
    ],
  },
  {
    key: 'material',
    label: 'Material',
    options: [
      { value: 'gold', label: 'Gold' },
      { value: 'diamond', label: 'Diamond' },
      { value: 'gemstone', label: 'Gemstone' },
      { value: 'silver', label: 'Silver' },
    ],
  },
  {
    key: 'goldPurity',
    label: 'Gold Purity',
    options: [
      { value: '14K', label: '14K' },
      { value: '18K', label: '18K' },
      { value: '22K', label: '22K' },
      { value: '24K', label: '24K' },
    ],
  },
  {
    key: 'gender',
    label: 'Gender',
    options: [
      { value: 'women', label: 'Women' },
      { value: 'men', label: 'Men' },
      { value: 'unisex', label: 'Unisex' },
    ],
  },
  {
    key: 'priceRange',
    label: 'Price Range',
    options: [
      { value: 'under-25k', label: 'Under ₹25,000' },
      { value: '25k-50k', label: '₹25,000 – ₹50,000' },
      { value: '50k-1l', label: '₹50,000 – ₹1,00,000' },
      { value: '1l-plus', label: '₹1,00,000+' },
    ],
  },
  {
    key: 'special',
    label: 'Special',
    options: [
      { value: 'new-arrivals', label: 'New Arrivals' },
      { value: 'bestsellers', label: 'Bestsellers' },
      { value: 'featured', label: 'Featured' },
    ],
  },
];

const SORT_OPTIONS: { value: ProductSortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'bestseller', label: 'Bestsellers' },
];

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

type ActiveFilters = Record<FilterKey, string[]>;

const defaultFilters = (): ActiveFilters => ({
  category: [],
  material: [],
  goldPurity: [],
  gender: [],
  priceRange: [],
  special: [],
});

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function buildSearchParams(
  filters: ActiveFilters,
  sort: ProductSortOption
): URLSearchParams {
  const p = new URLSearchParams();
  for (const [key, values] of Object.entries(filters)) {
    values.forEach((v) => p.append(key, v));
  }
  if (sort !== 'recommended') p.set('sort', sort);
  return p;
}

function parseSearchParams(sp: URLSearchParams): {
  filters: ActiveFilters;
  sort: ProductSortOption;
} {
  const filters = defaultFilters();
  const filterKeys: FilterKey[] = [
    'category',
    'material',
    'goldPurity',
    'gender',
    'priceRange',
    'special',
  ];
  filterKeys.forEach((key) => {
    const vals = sp.getAll(key);
    if (vals.length) filters[key] = vals;
  });

  // Support parameter aliases: ?type=rings -> category=rings
  const typeVals = sp.getAll('type');
  if (typeVals.length) {
    filters.category = Array.from(new Set([...filters.category, ...typeVals]));
  }

  // Support parameter aliases: ?gemstone= -> material=gemstone
  const gemstoneVals = sp.getAll('gemstone');
  if (gemstoneVals.length) {
    filters.material = Array.from(new Set([...filters.material, 'gemstone']));
  }

  // Support parameter aliases: ?metal= -> material=metal
  const metalVals = sp.getAll('metal');
  if (metalVals.length) {
    filters.material = Array.from(new Set([...filters.material, ...metalVals]));
  }

  const sort = (sp.get('sort') as ProductSortOption) ?? 'recommended';
  return { filters, sort };
}

function getActiveFilterPills(filters: ActiveFilters) {
  const pills: { key: FilterKey; value: string; label: string }[] = [];
  for (const group of FILTER_GROUPS) {
    const vals = filters[group.key];
    vals.forEach((v) => {
      const opt = group.options.find((o) => o.value === v);
      if (opt) pills.push({ key: group.key, value: v, label: opt.label });
    });
  }
  return pills;
}

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

interface FilterGroupPanelProps {
  group: FilterGroup;
  active: string[];
  onToggle: (key: FilterKey, value: string) => void;
}

function FilterGroupPanel({ group, active, onToggle }: FilterGroupPanelProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b py-4" style={{ borderColor: 'var(--gc-border)' }}>
      <button
        className="flex w-full items-center justify-between text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span
          className="text-[0.6875rem] font-[500] tracking-[0.14em] uppercase"
          style={{ color: 'var(--gc-text)' }}
        >
          {group.label}
        </span>
        <ChevronDown
          size={14}
          className="transition-transform duration-300"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            color: 'var(--gc-text-muted)',
          }}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="pt-3 flex flex-col gap-2.5">
              {group.options.map((opt) => {
                const isActive = active.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2.5 cursor-pointer group/check"
                  >
                    {/* Custom checkbox */}
                    <button
                      role="checkbox"
                      aria-checked={isActive}
                      onClick={() => onToggle(group.key, opt.value)}
                      className="w-4 h-4 shrink-0 rounded-sm border flex items-center justify-center transition-all duration-200"
                      style={{
                        borderColor: isActive
                          ? '#0D47A1'
                          : 'var(--gc-border)',
                        backgroundColor: isActive
                          ? '#0D47A1'
                          : 'transparent',
                      }}
                    >
                      {isActive && (
                        <Check size={9} className="text-white" strokeWidth={3} />
                      )}
                    </button>
                    <span
                      className="text-[0.8125rem] leading-none transition-colors duration-200 group-hover/check:text-gc-garnet"
                      style={{
                        color: isActive
                          ? '#0D47A1'
                          : 'var(--gc-text)',
                        fontWeight: isActive ? 600 : 400,
                      }}
                    >
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FilterSidebarContentProps {
  filters: ActiveFilters;
  onToggle: (key: FilterKey, value: string) => void;
  onClearAll: () => void;
  hasActive: boolean;
}

function FilterSidebarContent({
  filters,
  onToggle,
  onClearAll,
  hasActive,
}: FilterSidebarContentProps) {
  return (
    <div>
      {/* Sidebar header */}
      <div
        className="flex items-center justify-between pb-4 border-b"
        style={{ borderColor: 'var(--gc-border)' }}
      >
        <span
          className="text-[0.6875rem] font-[500] tracking-[0.18em] uppercase"
          style={{ color: 'var(--gc-text)' }}
        >
          Filters
        </span>
        {hasActive && (
          <button
            onClick={onClearAll}
            className="text-[0.6875rem] tracking-wider uppercase underline transition-colors duration-200"
            style={{ color: 'var(--gc-text-muted)' }}
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filter groups */}
      {FILTER_GROUPS.map((group) => (
        <FilterGroupPanel
          key={group.key}
          group={group}
          active={filters[group.key]}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────

interface ShopClientProps {
  initialParams: Record<string, string>;
}

export function ShopClient({ initialParams }: ShopClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialise state from URL
  const init = parseSearchParams(searchParams);
  const [filters, setFilters] = useState<ActiveFilters>(init.filters);
  const [sort, setSort] = useState<ProductSortOption>(init.sort);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setLoadError(false);

      const filter: ProductFilter = {
        categoryId: filters.category[0],
        material: filters.material[0] as ProductFilter['material'],
        goldPurity: filters.goldPurity[0] as ProductFilter['goldPurity'],
        gender: filters.gender[0] as ProductFilter['gender'],
      };

      try {
        const result = await Promise.race([
          getProducts(filter, sort, undefined, 48),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000)),
        ]);
        if (!cancelled) {
          const usingFallback = !result?.products.length;
          let nextProducts = usingFallback ? FALLBACK_PRODUCTS : result.products;
          if (usingFallback) {
            nextProducts = nextProducts.filter((product) =>
              (!filters.category.length || filters.category.includes(product.categoryId)) &&
              (!filters.material.length || filters.material.includes(product.material.primaryMetal)) &&
              (!filters.goldPurity.length || filters.goldPurity.includes(product.material.goldPurity ?? '')) &&
              (!filters.gender.length || filters.gender.includes(product.gender)),
            );
          }
          const special = filters.special[0];
          if (special === 'new-arrivals') nextProducts = nextProducts.filter((product) => product.newArrival);
          if (special === 'bestsellers') nextProducts = nextProducts.filter((product) => product.bestseller);
          if (special === 'featured') nextProducts = nextProducts.filter((product) => product.featured);
          setProducts(nextProducts);
        }
      } catch {
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadProducts();
    return () => { cancelled = true; };
  }, [filters, sort]);

  // Sync URL when filters/sort change
  useEffect(() => {
    const sp = buildSearchParams(filters, sort);
    const qs = sp.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, sort]);

  const handleToggle = useCallback((key: FilterKey, value: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setFilters(defaultFilters());
  }, []);

  const handleRemovePill = useCallback((key: FilterKey, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].filter((v) => v !== value),
    }));
  }, []);

  const activePills = getActiveFilterPills(filters);
  const hasActive = activePills.length > 0;

  // Skeleton count
  const SKELETON_COUNT = 12;
  // Mock "showing" count
  const showingCount = products.length;

  const sortLabel =
    SORT_OPTIONS.find((o) => o.value === sort)?.label ?? 'Recommended';

  return (
    <>
      {/* Mobile: filter trigger bar */}
      <div
        className="lg:hidden sticky top-[72px] z-[150] border-b flex items-center justify-between px-5 py-3"
        style={{
          backgroundColor: 'var(--gc-surface)',
          borderColor: 'var(--gc-border)',
        }}
      >
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center gap-2 text-[0.75rem] font-[500] tracking-[0.12em] uppercase"
          style={{ color: 'var(--gc-text)' }}
        >
          <SlidersHorizontal size={15} strokeWidth={1.5} />
          Filters
          {hasActive && (
            <span
              className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[0.5625rem] bg-gradient-to-r from-gc-garnet to-gc-ruby shadow-xs font-semibold"
            >
              {activePills.length}
            </span>
          )}
        </button>

        {/* Sort inline */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-1 text-[0.75rem] font-[500] tracking-[0.1em] uppercase"
            style={{ color: 'var(--gc-text)' }}
          >
            {sortLabel}
            <ChevronDown size={13} />
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-full mt-2 w-52 rounded-sm shadow-garnet border z-[200] overflow-hidden"
                style={{
                  backgroundColor: 'var(--gc-surface)',
                  borderColor: 'var(--gc-border)',
                }}
              >
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSort(opt.value);
                      setSortOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-[0.8125rem] transition-colors duration-200 flex items-center justify-between"
                    style={{
                      color:
                        sort === opt.value
                          ? '#0D47A1'
                          : 'var(--gc-text)',
                      backgroundColor:
                        sort === opt.value
                          ? 'rgba(92,11,12,0.06)'
                          : 'transparent',
                      fontWeight: sort === opt.value ? 600 : 400,
                    }}
                  >
                    {opt.label}
                    {sort === opt.value && <Check size={12} className="text-gc-garnet" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main shop layout */}
      <section className="gc-section" aria-label="Shop products">
        <div className="gc-container">
          <div className="flex gap-10 xl:gap-14">
            {/* ── Desktop Filter Sidebar ── */}
            <aside
              className="hidden lg:block w-[220px] xl:w-[240px] shrink-0"
              aria-label="Product filters"
            >
              <div className="sticky top-[100px]">
                <FilterSidebarContent
                  filters={filters}
                  onToggle={handleToggle}
                  onClearAll={handleClearAll}
                  hasActive={hasActive}
                />
              </div>
            </aside>

            {/* ── Right: Sort + Active Pills + Grid ── */}
            <div className="flex-1 min-w-0">
              {/* Sort bar — desktop */}
              <div
                className="hidden lg:flex items-center justify-between pb-6 border-b"
                style={{ borderColor: 'var(--gc-border)' }}
              >
                {/* Showing count */}
                <p
                  className="text-[0.8125rem]"
                  style={{ color: 'var(--gc-text-muted)' }}
                >
                  {loading ? 'Loading products…' : `Showing ${showingCount} products`}
                </p>

                <div className="flex items-center gap-4">
                  {/* Sort dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setSortOpen(!sortOpen)}
                      className="flex items-center gap-2 text-[0.75rem] font-[500] tracking-[0.1em] uppercase py-2 px-3 border rounded-sm transition-colors duration-200"
                      style={{
                        borderColor: 'var(--gc-border)',
                        color: 'var(--gc-text)',
                      }}
                    >
                      Sort: {sortLabel}
                      <ChevronDown
                        size={13}
                        className="transition-transform duration-200"
                        style={{
                          transform: sortOpen
                            ? 'rotate(180deg)'
                            : 'rotate(0deg)',
                        }}
                      />
                    </button>

                    <AnimatePresence>
                      {sortOpen && (
                        <>
                          {/* Click-away */}
                          <div
                            className="fixed inset-0 z-[90]"
                            onClick={() => setSortOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="absolute right-0 top-full mt-2 w-52 rounded-sm shadow-garnet border z-[100] overflow-hidden"
                            style={{
                              backgroundColor: 'var(--gc-surface)',
                              borderColor: 'var(--gc-border)',
                            }}
                          >
                            {SORT_OPTIONS.map((opt) => (
                              <button
                                key={opt.value}
                                onClick={() => {
                                  setSort(opt.value);
                                  setSortOpen(false);
                                }}
                                className="w-full text-left px-4 py-3 text-[0.8125rem] transition-colors duration-200 flex items-center justify-between"
                                style={{
                                  color:
                                    sort === opt.value
                                      ? '#0D47A1'
                                      : 'var(--gc-text)',
                                  backgroundColor:
                                    sort === opt.value
                                      ? 'rgba(92,11,12,0.06)'
                                      : 'transparent',
                                  fontWeight: sort === opt.value ? 600 : 400,
                                }}
                              >
                                {opt.label}
                                {sort === opt.value && <Check size={12} className="text-gc-garnet" />}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* View toggle */}
                  <div
                    className="flex border rounded-sm overflow-hidden"
                    style={{ borderColor: 'var(--gc-border)' }}
                  >
                    <button
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className="p-2 transition-colors duration-200"
                      style={{
                        backgroundColor:
                          viewMode === 'grid'
                            ? 'var(--gc-text)'
                            : 'transparent',
                        color:
                          viewMode === 'grid'
                            ? 'var(--gc-background)'
                            : 'var(--gc-text-muted)',
                      }}
                    >
                      <LayoutGrid size={15} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className="p-2 transition-colors duration-200"
                      style={{
                        backgroundColor:
                          viewMode === 'list'
                            ? 'var(--gc-text)'
                            : 'transparent',
                        color:
                          viewMode === 'list'
                            ? 'var(--gc-background)'
                            : 'var(--gc-text-muted)',
                      }}
                    >
                      <List size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filter pills */}
              {hasActive && (
                <div className="flex flex-wrap gap-2 mt-4 mb-6">
                  {activePills.map((pill) => (
                    <button
                      key={`${pill.key}-${pill.value}`}
                      onClick={() => handleRemovePill(pill.key, pill.value)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-[0.6875rem] font-[500] tracking-[0.08em] uppercase border rounded-sm transition-all duration-200 border-gc-garnet/40 bg-[#FFFFFF] text-gc-garnet hover:bg-gc-garnet hover:text-white shadow-xs"
                    >
                      {pill.label}
                      <X size={10} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                  ))}

                  <button
                    onClick={handleClearAll}
                    className="px-3 py-1.5 text-[0.6875rem] font-[500] tracking-[0.08em] uppercase transition-colors duration-200 text-gc-garnet hover:text-gc-ruby underline"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Product grid */}
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10'
                    : 'flex flex-col gap-6'
                }
                aria-label="Product listing"
              >
                {loading && Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
                {!loading && loadError && (
                  <p className="col-span-full py-20 text-center text-sm text-[var(--gc-text-muted)]">
                    We could not load the collection. Please refresh and try again.
                  </p>
                )}
                {!loading && !loadError && products.length === 0 && (
                  <p className="col-span-full py-20 text-center text-sm text-[var(--gc-text-muted)]">
                    No jewellery matches these filters.
                  </p>
                )}
                {!loading && !loadError && products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load more placeholder */}
              <div className="mt-16 text-center">
                <button
                  className="btn-secondary"
                  disabled={loading || products.length === 0}
                  aria-label="Load more products"
                >
                  Load More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mobile Filter Drawer ── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[350]"
              style={{ backgroundColor: 'rgba(22,22,22,0.5)' }}
              onClick={() => setMobileFiltersOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed top-0 left-0 bottom-0 z-[400] w-[300px] max-w-[90vw] overflow-y-auto"
              style={{ backgroundColor: 'var(--gc-surface)' }}
              role="dialog"
              aria-modal="true"
              aria-label="Product filters"
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between p-5 border-b sticky top-0 z-10"
                style={{
                  backgroundColor: 'var(--gc-surface)',
                  borderColor: 'var(--gc-border)',
                }}
              >
                <span
                  className="text-[0.6875rem] font-[600] tracking-[0.18em] uppercase"
                  style={{ color: 'var(--gc-text)' }}
                >
                  Filter
                </span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="w-8 h-8 flex items-center justify-center rounded-sm transition-colors hover:bg-[var(--gc-surface-muted)]"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Drawer body */}
              <div className="p-5">
                <FilterSidebarContent
                  filters={filters}
                  onToggle={handleToggle}
                  onClearAll={handleClearAll}
                  hasActive={hasActive}
                />
              </div>

              {/* Drawer footer */}
              <div
                className="sticky bottom-0 p-5 border-t"
                style={{
                  backgroundColor: 'var(--gc-surface)',
                  borderColor: 'var(--gc-border)',
                }}
              >
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-garnet w-full"
                >
                  View Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
