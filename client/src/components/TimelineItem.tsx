import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface TimelineItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export default function TimelineItem({ icon: Icon, title, description, delay = 0 }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="flex gap-4 items-start"
    >
      <div className="flex-shrink-0 w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold font-heading mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}
