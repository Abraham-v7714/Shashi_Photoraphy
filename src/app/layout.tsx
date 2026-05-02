import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { Instagram } from "@/components/ui/Icons";

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Shashi Photography | Luxury Photography Studio in Bengaluru",
  description: "High-end photography studio in Bengaluru specializing in weddings, portraits, and commercial photography. Crafting visual narratives through a lens of industrial luxury.",
  keywords: ["photography", "Bengaluru", "wedding photographer", "portrait studio", "commercial photography", "luxury photography"],
  authors: [{ name: "Shashi Photography" }],
  creator: "Shashi Photography",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shashiphotography.in",
    title: "Shashi Photography | Luxury Photography Studio in Bengaluru",
    description: "High-end photography studio in Bengaluru specializing in weddings, portraits, and commercial photography.",
    siteName: "Shashi Photography",
    images: [
      {
        url: "/assets/hero_bg.png",
        width: 1200,
        height: 630,
        alt: "Shashi Photography Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shashi Photography | Luxury Photography Studio in Bengaluru",
    description: "High-end photography studio in Bengaluru specializing in weddings, portraits, and commercial photography.",
    images: ["/assets/hero_bg.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${cormorant.variable} ${jakarta.variable}`}>
      <body className={`font-jakarta bg-offwhite text-charcoal antialiased`}>
        <Navbar />
        {children}
        <WhatsAppButton />
        {/* Footer */}
        <footer className="py-12 text-center text-charcoal/30 text-sm border-t border-border-light bg-offwhite font-jakarta">
          <div className="flex justify-center space-x-6 mb-6">
            <a
              href="https://www.instagram.com/shashiphotography__"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal/40 hover:text-charcoal transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={24} strokeWidth={1.5} />
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} Shashi Photography Studio. All rights reserved.</p>
          <p className="mt-2">Bengaluru, Karnataka</p>
        </footer>
      </body>
    </html>
  );
}
