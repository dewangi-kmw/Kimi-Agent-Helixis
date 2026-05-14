import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MessageSquare, Send } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', message: '' });

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-form',
        { opacity: 0, x: -40 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
        }
      );

      gsap.fromTo('.contact-info',
        { opacity: 0, x: 40 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', mobile: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="bg-gradient-to-b from-helixis-bg-primary to-helixis-bg-secondary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Get in Touch"
          title="From Device Hardware to ERP & Analytics"
          description="Helixis helps businesses build intelligence where it matters most — practical, scalable and AI driven transformation for real-world industry."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Form */}
          <form className="contact-form space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl px-5 py-4 text-helixis-text-primary placeholder-helixis-text-muted focus:border-helixis-accent focus:outline-none focus:shadow-glow-sm transition-all duration-300"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl px-5 py-4 text-helixis-text-primary placeholder-helixis-text-muted focus:border-helixis-accent focus:outline-none focus:shadow-glow-sm transition-all duration-300"
                  required
                />
              </div>
            </div>
            <div>
              <input
                type="tel"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="w-full bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl px-5 py-4 text-helixis-text-primary placeholder-helixis-text-muted focus:border-helixis-accent focus:outline-none focus:shadow-glow-sm transition-all duration-300"
              />
            </div>
            <div>
              <textarea
                placeholder="Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl px-5 py-4 text-helixis-text-primary placeholder-helixis-text-muted focus:border-helixis-accent focus:outline-none focus:shadow-glow-sm transition-all duration-300 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-helixis-accent text-helixis-bg-primary font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-helixis-accent-bright hover:shadow-glow hover:scale-[1.02]"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="contact-info space-y-8 lg:pl-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-helixis-text-primary mb-6">
                Contact Information
              </h3>
              <p className="text-helixis-text-secondary leading-relaxed">
                Ready to transform your manufacturing operations? Reach out to our team for a consultation or demo.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:sales@helixislabs.com"
                className="flex items-center gap-4 p-4 bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl hover:border-helixis-accent/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-helixis-accent/10 rounded-lg flex items-center justify-center group-hover:bg-helixis-accent/20 transition-colors">
                  <Mail className="w-5 h-5 text-helixis-accent" />
                </div>
                <div>
                  <p className="text-xs text-helixis-text-muted uppercase tracking-wider">Email</p>
                  <p className="text-helixis-text-primary font-medium">sales@helixislabs.com</p>
                </div>
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 p-4 bg-helixis-bg-secondary/60 border border-helixis-border rounded-xl hover:border-helixis-accent/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-helixis-accent/10 rounded-lg flex items-center justify-center group-hover:bg-helixis-accent/20 transition-colors">
                  <Phone className="w-5 h-5 text-helixis-accent" />
                </div>
                <div>
                  <p className="text-xs text-helixis-text-muted uppercase tracking-wider">Phone</p>
                  <p className="text-helixis-text-primary font-medium">(+91) 9876543210</p>
                </div>
              </a>

              <a
                href="https://wa.me/919876543210"
                className="flex items-center gap-4 p-4 bg-helixis-bg-secondary/60 border border-green-500/20 rounded-xl hover:border-green-500/50 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageSquare className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-helixis-text-muted uppercase tracking-wider">WhatsApp</p>
                  <p className="text-helixis-text-primary font-medium">Chat on WhatsApp</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;