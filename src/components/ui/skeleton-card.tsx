import { Skeleton } from "@/components/ui/skeleton";

export const BusinessCardSkeleton = () => (
  <div className="business-card w-full flex items-center gap-4 animate-pulse">
    <Skeleton className="flex-shrink-0 w-14 h-14 rounded-xl" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
    <Skeleton className="h-6 w-16 rounded-full" />
  </div>
);

export const OrderCardSkeleton = () => (
  <div className="bg-card rounded-2xl p-4 shadow-card animate-pulse">
    <div className="flex items-center gap-3 mb-3">
      <Skeleton className="w-12 h-12 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
    <div className="flex items-center justify-between">
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-4 w-16" />
    </div>
  </div>
);

export const CategoryChipSkeleton = () => (
  <Skeleton className="h-9 w-24 rounded-full" />
);
