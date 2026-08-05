import { ParticleField } from "@/components/shared/particle-field";

/** Fixed animated backdrop: grid, aurora blobs, particles, scanline. */
export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_35%,transparent_100%)]" />
      <div className="animate-aurora absolute -top-40 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full bg-neon-blue/12 blur-[130px]" />
      <div className="animate-aurora absolute top-1/3 -left-56 h-[480px] w-[480px] rounded-full bg-neon-purple/12 blur-[130px] [animation-delay:-6s]" />
      <div className="animate-aurora absolute -right-56 bottom-0 h-[480px] w-[520px] rounded-full bg-neon-cyan/10 blur-[130px] [animation-delay:-10s]" />
      <ParticleField className="absolute inset-0 h-full w-full" />
      <div className="animate-scanline absolute inset-x-0 h-24 bg-linear-to-b from-transparent via-neon-cyan/4 to-transparent" />
    </div>
  );
}
