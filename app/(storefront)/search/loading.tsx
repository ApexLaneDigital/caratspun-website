export default function SearchLoading() {
  return (
    <div className="min-h-screen bg-[#1a0203] text-[#D8C49A] py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Search header Skeleton */}
        <div className="space-y-4 max-w-2xl mx-auto text-center">
          <div className="h-8 w-48 bg-[#3d0a0b]/40 rounded mx-auto" />
          <div className="h-12 w-full bg-[#3d0a0b]/40 rounded-full border border-[#0D47A1]/40 mx-auto" />
          <div className="h-4 w-64 bg-[#3d0a0b]/40 rounded mx-auto" />
        </div>

        {/* Filter chips skeleton */}
        <div className="flex flex-wrap gap-2 justify-center py-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-8 w-24 bg-[#3d0a0b]/40 rounded-full border border-[#0D47A1]/40" />
          ))}
        </div>

        {/* Search results skeleton grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="border border-[#0D47A1]/40 bg-[#3d0a0b]/40 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-square w-full bg-[#0D47A1]/30" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-20 bg-[#0D47A1]/60 rounded" />
                <div className="h-5 w-4/5 bg-[#0D47A1]/60 rounded" />
                <div className="h-4 w-24 bg-[#0D47A1]/60 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
