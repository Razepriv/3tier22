import KPICard from '../KPICard';
import { TrendingUp, Users, Award } from 'lucide-react';

export default function KPICardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      <KPICard icon={TrendingUp} value="2.5X" label="Revenue Growth" />
      <KPICard icon={Users} value="95%" label="Customer Retention" delay={0.1} />
      <KPICard icon={Award} value="30+" label="Strategic Alliances" delay={0.2} />
    </div>
  );
}
