import Portfolio from "@/components/sections/Portfolio";

export const metadata = {
  title: "Portfolio | Shashi Photography",
  description: "Explore the full collection of photography works by Shashi Studio in Bengaluru.",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-offwhite text-charcoal overflow-x-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-5xl md:text-7xl font-light uppercase tracking-tighter text-charcoal mb-4">Portfolio</h1>
        <p className="text-charcoal/40 tracking-widest uppercase text-sm font-light">The Full Collection</p>
      </div>
      
      <Portfolio title="All Works" />
      
      <section className="py-24 px-6 text-center bg-offwhite-darker border-t border-border-light">
        <h2 className="text-3xl font-light uppercase tracking-widest text-charcoal mb-8">Inspired by our work?</h2>
        <a
          href="/#contact"
          className="inline-block px-10 py-4 bg-charcoal text-white text-sm font-medium uppercase tracking-widest hover:bg-charcoal/90 transition-colors"
        >
          Book Your Session
        </a>
      </section>
    </main>
  );
}
