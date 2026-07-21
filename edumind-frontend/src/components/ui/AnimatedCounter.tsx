import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface AnimatedCounterProps extends HTMLMotionProps<"span"> {
  value: number | string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ 
  value, 
  prefix = '', 
  suffix = '', 
  className,
  ...props 
}) => {
  // A simple spring animation for the number mounting
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className={cn("inline-block", className)}
      {...props}
    >
      {prefix}{value}{suffix}
    </motion.span>
  );
};
