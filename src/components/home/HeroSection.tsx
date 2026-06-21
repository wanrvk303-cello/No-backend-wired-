import { Leaf, Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-mountains.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-display-lg font-display font-bold text-white mb-4 leading-tight">
          Elevate your
          <br />
          perspective.
        </h1>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex items-center gap-6 text-white/80 text-sm font-medium">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4" />
            <span>Eco-friendly choices</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>Instant booking</span>
          </div>
        </div>
      </div>
    </section>
  );
}
