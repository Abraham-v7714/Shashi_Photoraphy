import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import TrustAndLocal from "@/components/sections/TrustAndLocal";
import InstagramCTA from "@/components/sections/InstagramCTA";
import Contact from "@/components/sections/Contact";
import InstagramFeed from "@/components/sections/InstagramFeed";

export default function Home() {
  return (
    <main className="min-h-screen bg-offwhite text-charcoal overflow-x-hidden pt-20 md:pt-0">
      <Hero />
      <Portfolio limit={3} showViewAll={true} />
      <Services />
      <TrustAndLocal />
      <InstagramCTA />
      <Contact />
      <InstagramFeed />
    </main>
  );
}
