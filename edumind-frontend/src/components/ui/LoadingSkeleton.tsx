import React from 'react';
import { cn } from '../../lib/utils';

interface LoadingSkeletonProps {
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ className }) => {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-slate-200/50 dark:bg-slate-800/50",
        className
      )}
    />
  );
};

export const CardSkeleton = () => (
  <div className="p-6 rounded-2xl border border-slate-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm flex flex-col space-y-4">
    <div className="flex justify-between items-start">
      <div className="space-y-2">
        <LoadingSkeleton className="h-4 w-24" />
        <LoadingSkeleton className="h-8 w-32" />
      </div>
      <LoadingSkeleton className="h-12 w-12 rounded-xl" />
    </div>
  </div>
);

export const TableRowSkeleton = () => (
  <div className="flex items-center space-x-4 py-4 px-6 border-b border-slate-100 dark:border-white/5">
    <LoadingSkeleton className="h-10 w-10 rounded-full" />
    <div className="space-y-2 flex-1">
      <LoadingSkeleton className="h-4 w-[250px]" />
      <LoadingSkeleton className="h-3 w-[200px]" />
    </div>
    <LoadingSkeleton className="h-8 w-24 rounded-md" />
  </div>
);
