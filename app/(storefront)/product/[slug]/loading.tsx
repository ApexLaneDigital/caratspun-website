export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-[#1a0203] text-[#D8C49A] py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-48 bg-[#3d0a0b]/40 rounded mb-8" />

        {/* Product Layout Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery placeholder */}
          <div className="space-y-4">
            <div className="aspect-square w-full bg-[#3d0a0b]/40 border border-[#0D47A1]/40 rounded-sm" />
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-[#3d0a0b]/40 border border-[#0D47A1]/40 rounded-sm shrink-0"
                />
              ))}
            </div>
          </div>

          {/* Details placeholder */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="h-4 w-24 bg-[#3d0a0b]/40 rounded" />
              <div className="h-8 w-3/4 bg-[#3d0a0b]/40 rounded" />
              <div className="h-6 w-32 bg-[#3d0a0b]/40 rounded" />
            </div>

            <div className="h-px bg-[#0D47A1]/40 w-full" />

            <div className="space-y-2">
              <div className="h-4 w-full bg-[#3d0a0b]/40 rounded" />
              <div className="h-4 w-5/6 bg-[#3d0a0b]/40 rounded" />
              <div className="h-4 w-2/3 bg-[#3d0a0b]/40 rounded" />
            </div>

            <div className="space-y-4 pt-4">
              <div className="h-10 w-full bg-[#3d0a0b]/40 rounded" />
              <div className="h-12 w-full bg-[#0D47A1]/60 rounded" />
            </div>

            {/* Spec blocks placeholder */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4 border border-[#0D47A1]/40 bg-[#3d0a0b]/40 rounded-sm space-y-2">
                  <div className="h-3 w-16 bg-[#0D47A1]/60 rounded" />
                  <div className="h-4 w-24 bg-[#0D47A1]/60 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
