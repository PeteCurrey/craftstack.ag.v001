import type { Metadata } from "next";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Contact Us | Craft Stack",
  description: "Get in touch with the Craft Stack team. Whether you're a producer, buyer, or enthusiast, we're here to help.",
};

export default function ContactPage() {
  return (
    <>
      <SchemaOrg 
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Craft Stack",
          description: "Contact information for Craft Stack platform.",
        }}
      />
      <div className="min-h-screen section-warm">
        {/* Hero */}
        <div className="section-dark py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&h=800&fit=crop')] bg-cover bg-center" />
          <div className="section-container relative z-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Connect</span>
              <div className="w-8 h-px bg-gold" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-cream mb-6">
              Get in <span className="italic text-gold">Touch</span>
            </h1>
            <p className="text-cream/60 max-w-xl mx-auto text-lg leading-relaxed font-body">
              Whether you're looking to list your brand, access trade intelligence, or share a story, 
              our team of industry experts is ready to assist.
            </p>
          </div>
        </div>

        <div className="section-container py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="card-artisan p-8 md:p-12">
                <h2 className="font-display text-3xl text-ink mb-8">Send a Message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-2 font-bold">Full Name</label>
                      <input type="text" className="w-full bg-cream-dark border border-copper/15 p-4 text-ink focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-2 font-bold">Email Address</label>
                      <input type="email" className="w-full bg-cream-dark border border-copper/15 p-4 text-ink focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-2 font-bold">Inquiry Type</label>
                    <select className="w-full bg-cream-dark border border-copper/15 p-4 text-ink focus:outline-none focus:border-copper transition-colors rounded-sm appearance-none">
                      <option>General Inquiry</option>
                      <option>Producer Verification</option>
                      <option>Trade Buyer Access</option>
                      <option>Editorial Submission</option>
                      <option>Advertising & Sponsorship</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-ink/40 mb-2 font-bold">Your Message</label>
                    <textarea className="w-full bg-cream-dark border border-copper/15 p-4 text-ink focus:outline-none focus:border-copper transition-colors rounded-sm h-40" placeholder="How can we help you?" />
                  </div>
                  <button type="submit" className="btn-primary w-full md:w-auto py-4 px-12 flex justify-center items-center gap-2">
                    Send Message <Send size={16} />
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="p-4 bg-copper/5 rounded-sm text-copper h-fit">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-ink mb-1">Email Us</h3>
                    <p className="text-ink/40 text-sm mb-2">For general inquiries and support</p>
                    <a href="mailto:hello@craftstack.co.uk" className="text-copper font-medium hover:underline">hello@craftstack.co.uk</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="p-4 bg-copper/5 rounded-sm text-copper h-fit">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-ink mb-1">Trade Desk</h3>
                    <p className="text-ink/40 text-sm mb-2">Direct line for verified buyers</p>
                    <a href="mailto:trade@craftstack.co.uk" className="text-copper font-medium hover:underline">trade@craftstack.co.uk</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="p-4 bg-copper/5 rounded-sm text-copper h-fit">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-ink mb-1">Response Time</h3>
                    <p className="text-ink/40 text-sm leading-relaxed">
                      Our experts are available Monday – Friday, 9am – 6pm GMT. 
                      We typically respond within 2 hours.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-ink text-cream p-10 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <MapPin size={120} />
                </div>
                <h3 className="font-display text-2xl text-gold mb-6">HQ</h3>
                <p className="text-cream/60 leading-relaxed font-body italic mb-8 text-lg">
                  "Based in the heart of the Northern Powerhouse, connecting artisans across the globe."
                </p>
                <div className="space-y-2 text-sm text-cream/40">
                  <p>12 Artisan Walk</p>
                  <p>Leeds, West Yorkshire</p>
                  <p>LS1 4PX, United Kingdom</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
