import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedCounter from '../components/AnimatedCounter';
import SectionHeader from '../components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { target: 100, suffix: '+', label: 'Finished Projects' },
  { target: 16, suffix: '+', label: 'Experience Years' },
  { target: 100, suffix: '+', label: 'Happy Clients' },
  { target: 50, suffix: '+', label: 'Skilled Experts' },
];

const clientLogos = [
  { src:"/public/images/partner-1.png" },
  {src:"/public/images/partner-2.png" },
  { src:"/public/images/partner-3.png" },
  { src:"/public/images/partner-4.png" },
  { src:"/public/images/partner-5.png" },
];

const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.stats-intro',
        { opacity: 0, y: 30 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        }
      );

      gsap.fromTo('.client-logo',
        { opacity: 0, y: 20 },
        {
          scrollTrigger: {
            trigger: '.client-logos-row',
            start: 'top 85%',
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-helixis-bg-secondary section-padding">
      <div className="section-container">
        <div className="stats-intro">
          <SectionHeader
            eyebrow="Why Helixis"
            title="Trusted by Industry Leaders"
            description="With 15+ years in enterprise and ERP transformation, Helixis leverages deep process understanding and technology expertise to deliver practical, AI- and ML-driven operational intelligence across the full stack."
            centered
          />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <AnimatedCounter
              key={index}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Client Logos */}
        <div className="client-logos-row">
          <p className="text-helixis-text-muted text-xs uppercase tracking-widest text-center mb-8">
            Trusted Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="client-logo group flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-helixis-bg-primary border border-helixis-border rounded-xl transition-all duration-300 hover:border-helixis-accent/30"
              >
                {/* <span className="font-display text-xl md:text-2xl font-bold text-helixis-text-muted group-hover:text-helixis-text-secondary transition-colors duration-300">
                  {logo.initial}
                </span> */}

                <img src={logo?.src} alt="partner"/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;