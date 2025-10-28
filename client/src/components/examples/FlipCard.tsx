import FlipCard from '../FlipCard';
import { ShoppingCart, Users, Wrench, Globe } from 'lucide-react';

export default function FlipCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
      <FlipCard
        icon={ShoppingCart}
        title="Commercial Sales"
        frontContent="Premium equipment for gyms"
        backContent="High-margin B2B sales with recurring service contracts"
      />
      <FlipCard
        icon={Users}
        title="Memberships"
        frontContent="Fitness center access"
        backContent="Recurring monthly revenue with 95% retention rate"
        delay={0.1}
      />
      <FlipCard
        icon={Wrench}
        title="After-Sales"
        frontContent="Service & maintenance"
        backContent="50-60% margin on service packages and spare parts"
        delay={0.2}
      />
      <FlipCard
        icon={Globe}
        title="Digital Marketplace"
        frontContent="Amazon & Flipkart"
        backContent="Expanding online reach to Tier 2 & 3 cities nationwide"
        delay={0.3}
      />
    </div>
  );
}
