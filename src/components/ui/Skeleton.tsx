import React from "react";

interface SkeletonProps {
  className?: string;
  count?: number;
}

export default function Skeleton({ className = "", count = 1 }: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-ink/5 rounded-sm ${className}`}
          style={{
            animationDelay: `${i * 0.1}s`,
            animationDuration: "1.5s",
          }}
        />
      ))}
    </>
  );
}

export function ProducerCardSkeleton() {
  return (
    <div className="card-artisan overflow-hidden">
      <Skeleton className="h-52 w-full" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-3 w-12" />
        </div>
        <Skeleton className="h-3 w-1/3" />
        <div className="space-y-2 py-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-full" />
        </div>
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>
      </div>
    </div>
  );
}
