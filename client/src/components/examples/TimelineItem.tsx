import TimelineItem from '../TimelineItem';
import { Building2, Rocket, Globe } from 'lucide-react';

export default function TimelineItemExample() {
  return (
    <div className="flex flex-col gap-8 p-8 max-w-2xl">
      <TimelineItem
        icon={Building2}
        title="Q1-Q2: Setup & Infrastructure"
        description="Mega showroom setup, inventory procurement, team hiring"
      />
      <TimelineItem
        icon={Rocket}
        title="Q3-Q4: Launch & Scale"
        description="Grand opening, marketing campaigns, franchise partnerships"
        delay={0.1}
      />
      <TimelineItem
        icon={Globe}
        title="Q5-Q6: Digital Expansion"
        description="E-commerce platform launch, multi-city expansion"
        delay={0.2}
      />
    </div>
  );
}
