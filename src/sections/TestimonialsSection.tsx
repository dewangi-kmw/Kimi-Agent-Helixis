import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "The team from Helixis is reliable, fast, and precise in their work. We already knew them from working together on other projects. You can trust the team to solve your challenges without hesitation.",
    author: 'Dietmar Schneider',
    role: 'Head of Sales & Customer Relations',
    company: 'DFS Aviation Services GmbH',
  },
  {
    quote: "The creative team combines CRM know-how with technological expertise — and that reliability, quality, precision, and empathetic communication made collaboration easy.",
    author: 'Robert Glaß',
    role: 'Co-Founder, Business Development Officer',
    company: 'Avantgarde Labs GmbH',
  },
  {
    quote: "We know the team for many years as they were one of the first certified experts in Germany. With a strategic alliance with us, more businesses will benefit from the low-code platform for process management and CRM.",
    author: 'Alex Donchuk',
    role: 'Global Channel Director',
    company: 'Creatio',
  },
];

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.testimonial-card',
        { opacity: 0, y: 40 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="bg-helixis-bg-secondary section-padding">
      <div className="section-container">
        <SectionHeader
          eyebrow="Testimonials"
          title="What Our Clients Say"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card bg-helixis-bg-secondary/60 backdrop-blur-xl border border-helixis-border rounded-2xl p-6 md:p-8 transition-all duration-400 hover:border-helixis-accent/20 hover:shadow-glow hover:-translate-y-1 relative"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-helixis-accent/10 mb-4" />

              {/* Quote text */}
              <p className="text-helixis-text-primary text-base leading-relaxed italic mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="mt-auto">
                <h4 className="font-display text-lg font-semibold text-helixis-text-primary">
                  {testimonial.author}
                </h4>
                <p className="text-helixis-text-secondary text-sm">
                  {testimonial.role}
                </p>
                <p className="text-helixis-text-muted text-sm">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;