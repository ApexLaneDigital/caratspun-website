export default function AccountLoading() {
  return (
    <div className="min-h-[80vh] bg-[#1a0203] text-[#D8C49A] py-12 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Skeleton */}
        <div className="mb-10 space-y-3">
          <div className="h-8 w-64 bg-[#3d0a0b]/40 rounded" />
          <div className="h-4 w-96 max-w-full bg-[#3d0a0b]/40 rounded" />
        </div>

        {/* Quick Stats Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 border border-[#0D47A1]/40 bg-[#3d0a0b]/40 rounded-sm space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#0D47A1]/60" />
              <div className="h-4 w-32 bg-[#0D47A1]/60 rounded" />
              <div className="h-3 w-48 bg-[#0D47A1]/60 rounded" />
            </div>
          ))}
        </div>

        {/* Content Section Skeleton */}
        <div className="p-8 border border-[#0D47A1]/40 bg-[#3d0a0b]/40 rounded-sm space-y-6">
          <div className="h-6 w-48 bg-[#0D47A1]/60 rounded" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-[#0D47A1]/40 rounded" />
            <div className="h-4 w-5/6 bg-[#0D47A1]/40 rounded" />
            <div className="h-4 w-4/6 bg-[#0D47A1]/40 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}
