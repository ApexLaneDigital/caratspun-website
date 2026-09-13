// GoldenCraft — ProductCardSkeleton
// Animated skeleton that mirrors ProductCard dimensions exactly.

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      {/* Image placeholder — 4:5 aspect ratio */}
      <div
        className="aspect-[4/5] rounded-sm"
        style={{ backgroundColor: 'var(--gc-surface-muted)' }}
      />

      {/* Text placeholders */}
      <div className="pt-4 space-y-2">
        {/* Material / category line */}
        <div
          className="h-2.5 rounded-sm w-1/2"
          style={{ backgroundColor: 'var(--gc-border)' }}
        />
        {/* Product name */}
        <div
          className="h-4 rounded-sm w-3/4"
          style={{ backgroundColor: 'var(--gc-border)' }}
        />
        {/* Price */}
        <div
          className="h-3 rounded-sm w-1/3 mt-2"
          style={{ backgroundColor: 'var(--gc-border)' }}
        />
      </div>
    </div>
  );
}
