import React from 'react';
import { cn } from '../../utils/cn.js';

const Skeleton = ({ className, ...props }) => (
  <div className={cn('skeleton-shimmer', className)} {...props} />
);

export const WeatherCardSkeleton = () => (
  <div className="glass-card p-8 flex flex-col gap-6">
    <Skeleton className="h-6 w-40" />
    <Skeleton className="h-20 w-48" />
    <div className="grid grid-cols-3 gap-4">
      <Skeleton className="h-16" />
      <Skeleton className="h-16" />
      <Skeleton className="h-16" />
    </div>
  </div>
);

export const ForecastSkeleton = () => (
  <div className="glass-card p-6 flex gap-4 overflow-hidden">
    {Array.from({ length: 6 }).map((_, i) => (
      <Skeleton key={i} className="h-24 w-20 flex-shrink-0 rounded-2xl" />
    ))}
  </div>
);

export default Skeleton;
