"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const date = formData.get("date");
    const serviceType = formData.get("serviceType");
    const message = formData.get("message");

    const phoneNumber = "917676636647";
    const whatsappMessage = `Hi Shashi Photography,

I'd like to inquire about your services.

*Name:* ${name}
*Email:* ${email}
*Date:* ${date || "Not specified"}
*Service:* ${serviceType}
*Message:* ${message}

Looking forward to hearing from you!`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
    
    setStatus("success");
    
    // Reset form after a delay
    setTimeout(() => {
      setStatus("idle");
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-offwhite border-t border-border-light relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-charcoal/[0.02] to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light uppercase tracking-widest text-charcoal mb-4">Inquire</h2>
          <div className="w-16 h-[1px] bg-charcoal/20 mx-auto mb-6"></div>
          <p className="text-charcoal/60 font-light max-w-xl mx-auto">
            Reserve your date or request a custom quote. We take on a limited number of commissions each year to ensure exclusivity.
          </p>
        </div>

        {status === "success" ? (
          <div className="text-center py-16 border border-border-light bg-white shadow-sm">
            <h3 className="text-2xl text-charcoal font-light uppercase tracking-widest mb-4">Inquiry Received</h3>
            <p className="text-charcoal/60 font-light">We will be in touch with you shortly to discuss your vision.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-12 border border-border-light shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-charcoal/50" htmlFor="name">Full Name</label>
                <input
                  required
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-transparent border-b border-charcoal/20 pb-2 text-charcoal placeholder-charcoal/20 focus:outline-none focus:border-charcoal transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-charcoal/50" htmlFor="email">Email Address</label>
                <input
                  required
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-transparent border-b border-charcoal/20 pb-2 text-charcoal placeholder-charcoal/20 focus:outline-none focus:border-charcoal transition-colors"
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-charcoal/50" htmlFor="date">Event Date (Optional)</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="w-full bg-transparent border-b border-charcoal/20 pb-2 text-charcoal/80 focus:outline-none focus:border-charcoal transition-colors [color-scheme:light]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs tracking-widest uppercase text-charcoal/50" htmlFor="serviceType">Service Type</label>
                <select
                  required
                  id="serviceType"
                  name="serviceType"
                  className="w-full bg-white border-b border-charcoal/20 pb-2 text-charcoal focus:outline-none focus:border-charcoal transition-colors"
                >
                  <option value="" disabled selected className="text-charcoal/20">Select a service</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Portrait">Portrait</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs tracking-widest uppercase text-charcoal/50" htmlFor="message">Message Details</label>
              <textarea
                required
                id="message"
                name="message"
                rows={4}
                className="w-full bg-transparent border-b border-charcoal/20 pb-2 text-charcoal placeholder-charcoal/20 focus:outline-none focus:border-charcoal transition-colors resize-none"
                placeholder="Tell us about your project or event..."
              ></textarea>
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-10 py-4 bg-charcoal text-white text-sm font-medium uppercase tracking-widest hover:bg-charcoal/90 transition-colors disabled:opacity-50"
              >
                {status === "loading" ? "Submitting..." : "Submit Inquiry"}
              </button>
              {status === "error" && (
                <p className="mt-4 text-red-600 text-sm font-light">Something went wrong. Please try again.</p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
