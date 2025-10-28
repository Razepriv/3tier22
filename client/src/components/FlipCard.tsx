import { useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface FlipCardProps {
  icon: LucideIcon;
  title: string;
  frontContent: string;
  backContent: string;
  delay?: number;
}

export default function FlipCard({ icon: Icon, title, frontContent, backContent, delay = 0 }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="perspective-1000 h-64"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Card className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center backface-hidden border-2">
          <div className="p-3 rounded-md bg-primary/10 mb-4">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold font-heading mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{frontContent}</p>
        </Card>
        
        <Card
          className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center backface-hidden border-2"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <p className="text-base font-medium">{backContent}</p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
