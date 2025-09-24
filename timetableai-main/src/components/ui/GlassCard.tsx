import React, { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  hover = false 
}) => {
  return (
    <div
      className={cn(
        'backdrop-blur-sm bg-white/70 dark:bg-black/30',
        'border border-white/30 dark:border-white/10',
        'rounded-2xl shadow-xl shadow-black/5 dark:shadow-black/20',
        hover && 'hover:bg-white/80 dark:hover:bg-black/40 hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/30',
        'transition-all duration-300 ease-out',
        className
      )}
    >
      {children}
    </div>
  );
};

export default GlassCard;