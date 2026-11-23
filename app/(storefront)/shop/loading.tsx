export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-[#1a0203] text-[#D8C49A] py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner / Title Skeleton */}
        <div className="space-y-3 max-w-xl">
          <div className="h-4 w-28 bg-[#3d0a0b]/40 rounded" />
          <div className="h-10 w-72 bg-[#3d0a0b]/40 rounded" />
          <div className="h-4 w-96 max-w-full bg-[#3d0a0b]/40 rounded" />
        </div>

        {/* Filter bar Skeleton */}
        <div className="h-12 w-full bg-[#3d0a0b]/40 rounded-sm border border-[#0D47A1]/40" />

        {/* Product Grid Skeleton: 6 product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="border border-[#0D47A1]/40 bg-[#3d0a0b]/40 rounded-sm overflow-hidden flex flex-col"
            >
              {/* Product Image placeholder */}
              <div className="aspect-square w-full bg-[#0D47A1]/30" />
              {/* Product Info placeholder */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-3 w-20 bg-[#0D47A1]/60 rounded" />
                  <div className="h-5 w-4/5 bg-[#0D47A1]/60 rounded" />
                  <div className="h-3 w-1/2 bg-[#0D47A1]/40 rounded" />
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#0D47A1]/30">
                  <div className="h-5 w-24 bg-[#0D47A1]/60 rounded" />
                  <div className="h-8 w-20 bg-[#0D47A1]/60 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
