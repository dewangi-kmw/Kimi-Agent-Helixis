import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SecondaryButton from '../components/SecondaryButton';

gsap.registerPlugin(ScrollTrigger);

const OpportunitySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.opportunity-text',
        { opacity: 0, y: 40 },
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

      gsap.fromTo('.opportunity-image',
        { opacity: 0, scale: 0.95 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="opportunity" className="bg-helixis-bg-primary section-padding">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="opportunity-text">
            <span className="text-helixis-accent text-xs uppercase tracking-[0.2em] font-medium mb-4 block">
              The Opportunity
            </span>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-helixis-text-primary leading-tight tracking-tight mb-6">
              Transform Legacy Systems Into{' '}
              <span className="gradient-text">Adaptive Operations</span>
            </h2>
            <p className="text-helixis-text-secondary text-lg leading-relaxed mb-6">
              Indian SMEs should prioritize monitoring and adapting operations instead of depending
              on capacity or market reach. Helixis uses AI, machine learning, and agentic
              technologies to connect outdated machines and fragmented workflows, automating
              anomaly detection, maintenance prediction, and workflow optimization.
            </p>
            <p className="text-helixis-text-secondary text-lg leading-relaxed mb-8">
              Intelligent agents analyze data and recommend actions, transforming legacy systems
              into adaptive operations for growth.
            </p>
            <SecondaryButton href="#solutions">Learn More</SecondaryButton>
          </div>

          {/* Image */}
          <div className="opportunity-image">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/opportunity.jpg"
                alt="Industrial transformation"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-helixis-accent/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OpportunitySection;
