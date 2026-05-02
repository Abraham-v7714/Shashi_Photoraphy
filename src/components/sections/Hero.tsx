import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-offwhite">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero_bg.png"
          alt="Shashi Photography Studio"
          fill
          priority
          className="object-cover transition-transform duration-[10s] ease-out scale-105 group-hover:scale-100"
        />
        {/* Sophisticated Overlays */}
        <div className="absolute inset-0 bg-charcoal/30"></div> {/* Subtle dark tint for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-offwhite via-transparent to-transparent"></div> {/* Fade into light theme body */}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        <div className="mb-8 overflow-hidden">
          <span className="inline-block text-white/60 uppercase tracking-[0.4em] text-xs md:text-sm font-light animate-fade-in-up">
            Bengaluru based premium studio
          </span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-light tracking-[0.02em] uppercase text-white mb-8 leading-[0.9]">
          Capture The <br />
          <span className="italic font-medium tracking-normal lowercase opacity-95">Essence</span>
        </h1>
        
        <p className="text-base md:text-lg text-white/80 font-light mb-12 max-w-xl text-balance tracking-wide leading-relaxed">
          Crafting visual narratives through a lens of industrial luxury. <br className="hidden md:block" />
          Where raw emotion meets clinical precision.
        </p>
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          <a
            href="#contact"
            className="px-12 py-5 bg-white text-charcoal text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal hover:text-white transition-all duration-500 shadow-xl"
          >
            Book Your Session
          </a>
          <a
            href="/portfolio"
            className="px-12 py-5 border border-white/30 text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-white/10 transition-all duration-500 backdrop-blur-sm"
          >
            Explore Portfolio
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="w-[1px] h-24 bg-gradient-to-b from-charcoal/20 to-transparent"></div>
      </div>
    </section>
  );
}
