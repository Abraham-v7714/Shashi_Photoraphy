"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Instagram } from "@/components/ui/Icons";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/#services" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  const instagramUrl = "https://www.instagram.com/shashiphotography__";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-light tracking-widest uppercase text-charcoal">
          Shashi Photography
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-light tracking-wide uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-charcoal/70 hover:text-charcoal transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-charcoal/70 hover:text-charcoal transition-colors duration-300"
            aria-label="Follow us on Instagram"
          >
            <Instagram size={20} strokeWidth={1.5} />
          </a>
          <Link
            href="/#contact"
            className="px-6 py-2 border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300"
          >
            Book Session
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-charcoal/5 md:hidden flex flex-col items-center py-8 space-y-6 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-light tracking-wide uppercase text-charcoal/70 hover:text-charcoal"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center space-x-2 text-lg font-light tracking-wide uppercase text-charcoal/70 hover:text-charcoal"
          >
            <Instagram size={20} strokeWidth={1.5} />
            <span>Instagram</span>
          </a>
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="px-8 py-3 mt-4 border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300"
          >
            Book Session
          </Link>
        </div>
      )}
    </nav>
  );
}
