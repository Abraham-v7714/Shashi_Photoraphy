import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite px-6">
      <div className="text-center">
        <h1 className="text-9xl font-serif font-light text-charcoal/10 mb-4 animate-pulse">404</h1>
        <h2 className="text-3xl font-serif font-light uppercase tracking-widest text-charcoal mb-6">Page Not Found</h2>
        <p className="text-charcoal/60 font-light mb-10 max-w-md mx-auto">
          The cinematic moment you are looking for doesn't exist or has been moved to a different gallery.
        </p>
        <Link
          href="/"
          className="inline-block px-12 py-5 bg-charcoal text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal/90 transition-all duration-500"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
