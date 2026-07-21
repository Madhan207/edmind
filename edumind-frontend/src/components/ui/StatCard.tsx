import React from 'react';
import { cn } from '../../lib/utils';
import { GlassCard } from './GlassCard';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger';
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  trend, 
  className,
  color = 'primary'
}) => {
  
  const colorMap = {
    primary: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600',
    secondary: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600',
    accent: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600',
    success: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600',
    warning: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600',
    danger: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600',
  };

  return (
    <GlassCard className={cn("p-6", className)} hoverEffect>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
          <h3 className="text-3xl font-heading font-bold text-slate-900 dark:text-white">
            {value}
          </h3>
          
          {trend && (
            <div className="mt-2 flex items-center text-sm">
              <span className={cn(
                "font-semibold flex items-center gap-1",
                trend.isPositive ? "text-emerald-600" : "text-rose-600"
              )}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className="text-slate-400 ml-2">vs last month</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-2xl", colorMap[color])}>
          {icon}
        </div>
      </div>
    </GlassCard>
  );
};
