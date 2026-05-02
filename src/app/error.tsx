"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite px-6">
      <div className="text-center">
        <h1 className="text-6xl font-serif font-light text-charcoal mb-4">Error</h1>
        <h2 className="text-2xl font-serif font-light uppercase tracking-widest text-charcoal mb-6">Something went wrong</h2>
        <p className="text-charcoal/60 font-light mb-10 max-w-md mx-auto">
          We encountered a technical glitch while processing your visual narrative.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            className="px-12 py-5 border border-charcoal text-charcoal text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal hover:text-white transition-all duration-500"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-12 py-5 bg-charcoal text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal/90 transition-all duration-500"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
