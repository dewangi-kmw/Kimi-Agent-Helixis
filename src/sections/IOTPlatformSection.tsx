import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const IOTPlatformSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.platform-card',
        { opacity: 0, y: 50 },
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

      // Connecting lines animation
      const lines = document.querySelectorAll('.platform-line');
      gsap.fromTo(lines,
        { strokeDashoffset: 200 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.2,
          delay: 0.5,
          ease: 'power2.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="platform" className="bg-helixis-bg-primary section-padding overflow-hidden">
      <div className="section-container">
        <SectionHeader
          eyebrow="IOT Platform"
          title="Watch our IOT platform in action"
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

export default IOTPlatformSection;
