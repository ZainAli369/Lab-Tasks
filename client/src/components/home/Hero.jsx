import Panel from '../ui/Panel';

export default function Hero() {
  return (
    <Panel as="section" className="hero-glow p-10 text-center md:p-16">
      <span className="pill inline-block px-4 py-1 text-xs uppercase tracking-widest text-[#9a97b0]">
        Winter 2026 Collection · Now Live
      </span>
      <h1 className="mt-5 text-4xl font-bold md:text-6xl">
        Engineered for <span className="grad-text">-20°C</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-[#9a97b0]">
        Recycled ripstop outerwear, built to keep you warm without the weight.
      </p>
    </Panel>
  );
}
