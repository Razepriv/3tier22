import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ProgressBarProps {
  percentage: number;
  label?: string;
  color?: string;
  height?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({
  percentage,
  label,
  color = 'bg-primary',
  height = 'h-3',
  showPercentage = true,
}: ProgressBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-semibold text-muted-foreground">{percentage}%</span>
          )}
        </div>
      )}
      <div className={`w-full ${height} bg-muted rounded-md overflow-hidden`}>
        <motion.div
          className={`${height} ${color} rounded-md`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : {}}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  );
}
