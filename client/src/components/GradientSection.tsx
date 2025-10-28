import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GradientSectionProps {
  children: ReactNode;
  gradient?: string;
  className?: string;
  id?: string;
}

export default function GradientSection({
  children,
  gradient = 'from-blue-600/10 via-indigo-600/10 to-blue-600/10',
  className = '',
  id,
}: GradientSectionProps) {
  return (
    <section
      id={id}
      className={`min-h-screen flex items-center justify-center relative overflow-hidden ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} -z-10`} />
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 50%)`,
          backgroundSize: '200% 200%',
        }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl z-10">
        {children}
      </div>
    </section>
  );
}
