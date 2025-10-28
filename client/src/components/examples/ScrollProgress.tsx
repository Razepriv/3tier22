import ScrollProgress from '../ScrollProgress';

export default function ScrollProgressExample() {
  return (
    <div className="relative">
      <ScrollProgress />
      <div className="flex flex-col gap-4 p-8">
        <p>Scroll down to see the progress bar at the top</p>
        <div className="h-[200vh] bg-gradient-to-b from-primary/10 to-accent/10 rounded-md p-8">
          <p className="text-2xl font-bold">Scroll content area</p>
        </div>
      </div>
    </div>
  );
}
