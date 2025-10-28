import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface KPICardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  delay?: number;
}

export default function KPICard({ icon: Icon, value, label, delay = 0 }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer border-2">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="p-3 rounded-md bg-primary/10">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div className="text-4xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {value}
          </div>
          <div className="text-sm font-medium text-muted-foreground">
            {label}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
