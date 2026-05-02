import { Camera, Focus, MonitorPlay, Baby, Aperture } from "lucide-react";

const services = [
  {
    title: "Weddings",
    description: "Cinematic and timeless documentation of your most significant day. We capture the raw emotion, grandeur, and intimate moments.",
    icon: <Camera size={32} strokeWidth={1} />,
    price: "Starting at ₹1,50,000",
  },
  {
    title: "Candid",
    description: "Unscripted and authentic moments captured as they happen. We focus on natural expressions and the silent stories between people.",
    icon: <Aperture size={32} strokeWidth={1} />,
    price: "Starting at ₹40,000",
  },
  {
    title: "Portraits",
    description: "Fine-art portraiture tailored for individuals, couples, and editorials. Minimalist framing that highlights authentic personality.",
    icon: <Focus size={32} strokeWidth={1} />,
    price: "Starting at ₹25,000",
  },
  {
    title: "Baby Shoot",
    description: "Preserving the fleeting early moments of your little ones. Gentle, patient sessions that capture innocence and joy.",
    icon: <Baby size={32} strokeWidth={1} />,
    price: "Starting at ₹20,000",
  },
  {
    title: "Commercial",
    description: "High-end product and fashion photography for brands that demand an elite aesthetic and precise execution.",
    icon: <MonitorPlay size={32} strokeWidth={1} />,
    price: "Custom Quote",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-offwhite-darker border-y border-border-light">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-light uppercase tracking-widest text-charcoal mb-4">Our Services</h2>
          <div className="w-16 h-[1px] bg-charcoal/20 mx-auto mb-6"></div>
          <p className="text-charcoal/60 font-light max-w-2xl mx-auto">
            Tailored visual experiences designed with an uncompromising commitment to quality and aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-10 border border-border-light hover:border-charcoal/30 transition-colors duration-500 bg-white group shadow-sm flex flex-col ${
                index >= 3 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="text-charcoal/30 mb-8 group-hover:text-charcoal transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-light uppercase tracking-wide text-charcoal mb-4">
                {service.title}
              </h3>
              <p className="text-charcoal/60 font-light leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              <div className="text-sm tracking-widest text-charcoal/40 uppercase pt-4 border-t border-border-light/50">
                {service.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
