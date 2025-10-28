import GradientSection from '../GradientSection';

export default function GradientSectionExample() {
  return (
    <GradientSection gradient="from-primary/20 via-secondary/20 to-accent/20">
      <div className="text-center">
        <h1 className="text-5xl font-bold font-heading mb-4">
          Gradient Section Example
        </h1>
        <p className="text-xl text-muted-foreground">
          Beautiful animated gradient background
        </p>
      </div>
    </GradientSection>
  );
}
