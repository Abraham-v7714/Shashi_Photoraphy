"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

const images = [
  { id: 1, src: "/assets/portfolio_wedding.png", title: "Weddings", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "/assets/portfolio_portrait.png", title: "Portraits", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "/assets/portfolio_commercial.png", title: "Commercial", span: "md:col-span-1 md:row-span-2" },
  { id: 4, src: "/assets/portfolio_editorial.png", title: "Editorial", span: "md:col-span-1 md:row-span-1" },
  { id: 5, src: "/assets/portfolio_architecture.png", title: "Architecture", span: "md:col-span-1 md:row-span-1" },
];

interface PortfolioProps {
  limit?: number;
  title?: string;
  showViewAll?: boolean;
}

export default function Portfolio({ limit, title = "Selected Works", showViewAll = false }: PortfolioProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const displayedImages = limit ? images.slice(0, limit) : images;

  return (
    <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-light uppercase tracking-widest text-charcoal mb-4">{title}</h2>
        <div className="w-16 h-[1px] bg-charcoal/20 mx-auto"></div>
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
        {displayedImages.map((img) => (
          <motion.div
            key={img.id}
            className={`relative group cursor-pointer overflow-hidden ${img.span}`}
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={() => setSelectedImage(img.src)}
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
              <span className="text-charcoal text-lg font-light tracking-widest uppercase bg-white/80 px-4 py-2">{img.title}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {showViewAll && (
        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center space-x-2 text-charcoal/60 hover:text-charcoal transition-colors group tracking-widest uppercase text-sm font-light"
          >
            <span>View All Works</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-charcoal/70 hover:text-charcoal transition-colors z-50"
            >
              <X size={36} strokeWidth={1} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl h-[80vh]"
            >
              <Image
                src={selectedImage}
                alt="Selected Portfolio Work"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
