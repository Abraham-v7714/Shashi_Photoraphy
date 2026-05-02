import { Instagram } from "@/components/ui/Icons";

export default function InstagramCTA() {
  const instagramUrl = "https://www.instagram.com/shashiphotography__";

  return (
    <section className="py-24 px-6 bg-white border-t border-border-light">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-offwhite mb-8">
          <Instagram size={32} className="text-charcoal" strokeWidth={1} />
        </div>
        <h2 className="text-3xl md:text-4xl font-light uppercase tracking-[0.2em] text-charcoal mb-6">
          Follow Our Journey
        </h2>
        <p className="text-charcoal/60 font-light mb-10 max-w-xl mx-auto leading-relaxed">
          Stay updated with our latest works, behind-the-scenes moments, and photography tips on Instagram.
        </p>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-12 py-5 border border-charcoal text-charcoal text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal hover:text-white transition-all duration-500"
        >
          @shashiphotography__
        </a>
      </div>
    </section>
  );
}
