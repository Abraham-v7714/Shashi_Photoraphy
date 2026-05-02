"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";
import { Instagram as InstagramIcon } from "@/components/ui/Icons";

const instagramPosts = [
  { url: "https://www.instagram.com/p/DUP6Ud9j9Gj/", img: "/assets/portfolio_wedding.png", likes: "1.4k" },
  { url: "https://www.instagram.com/p/DQB80N_CYw9/", img: "/assets/portfolio_portrait.png", likes: "980" },
  { url: "https://www.instagram.com/p/DPB0ttGE21b/", img: "/assets/portfolio_commercial.png", likes: "2.1k" },
  { url: "https://www.instagram.com/p/DMscbSwpwVL/", img: "/assets/portfolio_editorial.png", likes: "1.2k" },
  { url: "https://www.instagram.com/p/DJmEv6Tq5T2/", img: "/assets/hero_bg.png", likes: "3.5k" },
  { url: "https://www.instagram.com/p/DIWEuRusqvF/", img: "/assets/portfolio_portrait.png", likes: "1.1k" },
  { url: "https://www.instagram.com/p/DEo3kfHM8uw/", img: "/assets/portfolio_wedding.png", likes: "2.8k" },
  { url: "https://www.instagram.com/p/CyB5E-WSbIP/", img: "/assets/portfolio_commercial.png", likes: "1.5k" },
  { url: "https://www.instagram.com/p/CygpopTSTSt/", img: "/assets/portfolio_editorial.png", likes: "1.9k" },
  { url: "https://www.instagram.com/p/Cvu0V_qPytu/", img: "/assets/hero_bg.png", likes: "2.2k" },
  { url: "https://www.instagram.com/p/ChENpUeLEbt/", img: "/assets/portfolio_portrait.png", likes: "1.3k" },
];

export default function InstagramFeed() {
  const instagramUrl = "https://www.instagram.com/shashiphotography__";

  // Duplicate the list for seamless loop
  const duplicatedPosts = [...instagramPosts, ...instagramPosts];

  return (
    <section className="py-24 bg-offwhite border-t border-border-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-light uppercase tracking-widest text-charcoal flex items-center justify-center md:justify-start gap-3">
            <InstagramIcon size={28} strokeWidth={1.5} />
            On Instagram
          </h2>
          <p className="text-charcoal/40 text-sm tracking-widest uppercase mt-2">@shashiphotography__</p>
        </div>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border border-charcoal/20 text-charcoal text-xs uppercase tracking-widest hover:bg-charcoal hover:text-white transition-all duration-500"
        >
          Follow Account
        </a>
      </div>

      {/* Marquee Container */}
      <div className="relative flex whitespace-nowrap">
        <motion.div
          className="flex gap-4"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedPosts.map((post, index) => (
            <a
              key={index}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-[300px] aspect-square group overflow-hidden bg-charcoal flex-shrink-0"
            >
              <Image
                src={post.img}
                alt="Instagram Post"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Heart size={18} fill="white" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle size={18} fill="white" />
                  <span>View Post</span>
                </div>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
