import AnimatedCounter from '../AnimatedCounter';

export default function AnimatedCounterExample() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="text-4xl font-bold">
        <AnimatedCounter end={2.5} decimals={1} suffix="X" className="text-primary" />
      </div>
      <div className="text-3xl font-semibold">
        <AnimatedCounter end={95} suffix="%" className="text-secondary" />
      </div>
      <div className="text-2xl">
        <AnimatedCounter end={30} prefix="₹" suffix=" Cr" className="text-accent" />
      </div>
    </div>
  );
}
