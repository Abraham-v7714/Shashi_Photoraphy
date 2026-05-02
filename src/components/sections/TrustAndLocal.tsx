export default function TrustAndLocal() {
  const testimonials = [
    {
      text: "Shashi captured our wedding with such an incredible eye for detail. The images feel like cinematic stills from a movie.",
      author: "Anjali & Rohan",
      type: "Wedding Clients",
    },
    {
      text: "The industrial aesthetic is exactly what we wanted for our brand campaign. Impeccable professionalism.",
      author: "Vikram S.",
      type: "Creative Director",
    },
    {
      text: "A master of light and shadows. The portraits we received surpassed all our expectations.",
      author: "Priya M.",
      type: "Fashion Editorial",
    },
  ];

  return (
    <section id="about" className="py-32 px-6 bg-offwhite">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-light uppercase tracking-[0.2em] text-charcoal mb-6">
            Client Stories
          </h2>
          <div className="w-16 h-[1px] bg-charcoal/20 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`relative p-8 border border-border-light bg-white shadow-sm ${index === 2 ? 'md:col-span-2 max-w-2xl mx-auto' : ''}`}>
              <p className="text-lg text-charcoal/70 font-light italic mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="text-charcoal tracking-widest uppercase text-sm font-medium">{testimonial.author}</h4>
                <span className="text-charcoal/40 text-xs tracking-widest uppercase">{testimonial.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
