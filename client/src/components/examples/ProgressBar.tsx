import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="flex flex-col gap-6 p-8 max-w-md">
      <ProgressBar percentage={95} label="Customer Retention" />
      <ProgressBar percentage={75} label="Market Penetration" color="bg-secondary" />
      <ProgressBar percentage={60} label="Digital Growth" color="bg-accent" />
    </div>
  );
}
