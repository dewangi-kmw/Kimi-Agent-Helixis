import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const OurERPSection: React.FC = () => {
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
          eyebrow="Our ERP"
          title="What Our ERP exhibits"
        />

         {/* Platform Image */}
         <div className="relative rounded-2xl overflow-hidden">
          <img
            src="/images/platform.jpg"
            alt="Platform Architecture"
            className="w-full h-auto object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-helixis-bg-primary via-helixis-bg-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default OurERPSection;